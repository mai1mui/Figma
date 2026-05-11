<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    // ==========================================
    // Helper: build URL cho avatar
    // ==========================================
    private function buildAvatarUrl(?string $avatar): string
    {
        $avatar = $avatar ?: 'avatar.jpg';
        if ($avatar === 'avatar.jpg') {
            return asset('avatar.jpg');
        }
        return asset('storage/' . ltrim($avatar, '/'));
    }

    // ==========================================
    // GET /api/users
    // Hiển thị danh sách user (có filter & phân trang)
    // ==========================================
    public function index(Request $request)
    {
        try {
            $query = DB::table('accounts')
                ->select('AccountID', 'AName', 'Email', 'ARole', 'AStatus', 'ApprovalStatus', 'CreatedAt', 'Avatar')
                ->orderByDesc('CreatedAt');

            // --- Optional filter ---
            if ($request->has('role')) {
                $query->where('ARole', $request->role);
            }

            if ($request->has('status')) {
                $query->where('AStatus', $request->status);
            }

            if ($search = $request->query('search')) {
                $query->where(function ($q) use ($search) {
                    $q->where('AName', 'like', "%$search%")
                      ->orWhere('Email', 'like', "%$search%");
                });
            }

            $perPage = (int) $request->query('per_page', 10);
            $users = $query->paginate($perPage);

            // Gắn URL avatar cho từng user
            foreach ($users->items() as $u) {
                $u->AvatarUrl = $this->buildAvatarUrl($u->Avatar);
            }

            return response()->json([
                'data' => $users->items(),
                'total' => $users->total(),
                'per_page' => $users->perPage(),
                'page' => $users->currentPage(),
            ]);
        } catch (\Throwable $e) {
            \Log::error('USER INDEX ERROR', ['msg' => $e->getMessage()]);
            return response()->json(['message' => 'Server error'], 500);
        }
    }

    // ==========================================
    // PUT /api/users/{id}
    // Cập nhật thông tin user (profile + avatar)
    // ==========================================
    public function update(Request $request, $id)
    {
        try {
            \Log::info('UPDATE USER', ['id' => $id, 'data' => $request->all()]);

            // Gom tất cả field có thể cập nhật
            $merged = $request->only([
                'AccountID', 'AName', 'Email', 'ARole', 'AStatus', 'ApprovalStatus'
            ]);

            Validator::make($merged, [
                'AccountID' => 'nullable|string|max:20',
                'AName' => 'nullable|string|max:100',
                'Email' => 'nullable|email|max:100',
                'ARole' => 'nullable|string|max:20',
                'AStatus' => 'nullable|string|max:20',
                'ApprovalStatus' => 'nullable|string|max:20',
            ])->validate();

            $user = DB::table('accounts')->where('AccountID', $id)->first();
            if (!$user) return response()->json(['message' => 'User not found'], 404);

            $data = [];
            foreach ($merged as $key => $value) {
                if ($value !== null && $value !== '') {
                    $data[$key] = $value;
                }
            }

            // Avatar upload
            if ($request->hasFile('avatar') || $request->hasFile('Avatar')) {
                $request->validate([
                    'avatar' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
                    'Avatar' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
                ]);

                $file = $request->file('avatar') ?: $request->file('Avatar');

                // Xóa avatar cũ nếu có
                if (!empty($user->Avatar) && $user->Avatar !== 'avatar.jpg') {
                    Storage::disk('public')->delete($user->Avatar);
                }

                $path = $file->store('avatars', 'public');
                $data['Avatar'] = $path;
            }

            if (empty($data)) {
                return response()->json(['message' => 'Nothing changed'], 200);
            }

            DB::table('accounts')->where('AccountID', $id)->update($data);

            $newId = $data['AccountID'] ?? $id;
            $u = DB::table('accounts')
                ->select('AccountID','AName','Email','ARole','AStatus','ApprovalStatus','CreatedAt','Avatar')
                ->where('AccountID', $newId)
                ->first();

            if ($u) {
                $u->AvatarUrl = $this->buildAvatarUrl($u->Avatar);
            }

            return response()->json(['message' => 'User updated', 'data' => $u]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['message' => $e->getMessage(), 'errors' => $e->errors()], 422);
        } catch (\Throwable $e) {
            \Log::error('UPDATE USER ERROR', ['id' => $id, 'msg' => $e->getMessage()]);
            return response()->json(['message' => 'Server error: '.$e->getMessage()], 500);
        }
    }

    // ==========================================
    // POST /api/users/{id}/avatar
    // Upload avatar theo AccountID cụ thể
    // ==========================================
    public function uploadAvatar(Request $request, $id)
    {
        $request->validate([
            'avatar' => 'required|image|mimes:jpg,jpeg,png,gif|max:2048',
        ]);

        $user = DB::table('accounts')->where('AccountID', $id)->first();
        if (!$user) return response()->json(['message' => 'User not found'], 404);

        if (!empty($user->Avatar) && $user->Avatar !== 'avatar.jpg') {
            Storage::disk('public')->delete($user->Avatar);
        }

        $path = $request->file('avatar')->store('avatars', 'public');

        DB::table('accounts')->where('AccountID', $id)->update(['Avatar' => $path]);

        return response()->json([
            'message' => 'Avatar updated successfully',
            'avatar'  => $path,
            'url'     => $this->buildAvatarUrl($path),
        ]);
    }

    // ==========================================
    // POST /api/me/avatar
    // Cập nhật avatar cho user đang đăng nhập
    // ==========================================
    public function updateAvatar(Request $request)
    {
        $request->validate([
            'avatar' => 'required|image|mimes:jpg,jpeg,png,gif|max:2048',
        ]);

        $account = $request->user();
        if (!$account) return response()->json(['message' => 'Unauthenticated'], 401);

        $user = DB::table('accounts')->where('AccountID', $account->AccountID)->first();
        if (!$user) return response()->json(['message' => 'User not found'], 404);

        if (!empty($user->Avatar) && $user->Avatar !== 'avatar.jpg') {
            Storage::disk('public')->delete($user->Avatar);
        }

        $path = $request->file('avatar')->store('avatars', 'public');

        DB::table('accounts')
            ->where('AccountID', $account->AccountID)
            ->update(['Avatar' => $path]);

        return response()->json([
            'status'  => true,
            'message' => 'Avatar updated successfully',
            'avatar'  => $this->buildAvatarUrl($path),
        ]);
    }

    // ==========================================
    // DELETE /api/users/{id}
    // Xoá tài khoản (kèm avatar)
    // ==========================================
    public function destroy($id)
    {
        $user = DB::table('accounts')->where('AccountID', $id)->first();
        if (!$user) return response()->json(['message' => 'User not found'], 404);

        if (!empty($user->Avatar) && $user->Avatar !== 'avatar.jpg') {
            Storage::disk('public')->delete($user->Avatar);
        }

        $deleted = DB::table('accounts')->where('AccountID', $id)->delete();

        if (!$deleted) {
            return response()->json(['message' => 'Delete failed'], 400);
        }

        return response()->json(['message' => 'User deleted']);
    }
}
