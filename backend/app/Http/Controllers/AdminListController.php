<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminListController extends Controller
{
    /**
     * GET /api/admin/list/accounts
     * Hiển thị danh sách rút gọn (compact) của accounts:
     * - Có thể lọc theo role/status
     * - Có thể sắp xếp theo created, top, random
     * - Có thể giới hạn số lượng (per_page)
     */
    public function accounts(Request $request)
    {
        try {
            $perPage = (int) $request->query('per_page', 5);
            $sort = $request->query('sort', 'latest'); // latest | top | random
            $role = $request->query('role');           // filter: admin, user, etc
            $status = $request->query('status');       // filter: Active, Inactive, Pending...

            $query = DB::table('accounts')
                ->select('AccountID', 'AName', 'Email', 'ARole', 'AStatus', 'ApprovalStatus', 'CreatedAt', 'Avatar')
                ->orderByDesc('CreatedAt');

            // ----- Filters -----
            if ($role) {
                $query->where('ARole', $role);
            }

            if ($status) {
                $query->where('AStatus', $status);
            }

            // ----- Sorting -----
            switch ($sort) {
                case 'top':
                    // ví dụ: sắp theo ApprovalStatus hoặc theo bảng xếp hạng riêng (có thể tuỳ chỉnh)
                    $query->orderBy('ApprovalStatus', 'desc');
                    break;

                case 'random':
                    $query->inRandomOrder();
                    break;

                default:
                    $query->orderByDesc('CreatedAt');
                    break;
            }

            $users = $query->limit($perPage)->get();

            // Gắn Avatar URL
            foreach ($users as $u) {
                $u->Avatar = $u->Avatar ?: 'avatar.jpg';
                $u->AvatarUrl = $u->Avatar === 'avatar.jpg'
                    ? asset('avatar.jpg')
                    : asset('storage/' . $u->Avatar);
            }

            return response()->json([
                'status' => true,
                'message' => 'Accounts fetched successfully',
                'count' => $users->count(),
                'data' => $users,
            ]);
        } catch (\Throwable $e) {
            \Log::error('ADMIN LIST ACCOUNTS ERROR', ['msg' => $e->getMessage()]);
            return response()->json([
                'status' => false,
                'message' => 'Server error: ' . $e->getMessage(),
            ], 500);
        }
    }
}
