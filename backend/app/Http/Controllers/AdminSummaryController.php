<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminSummaryController extends Controller
{
    /**
     * GET /api/admin/summary
     * Trả về dữ liệu tổng hợp cho dashboard admin:
     * - Tổng số tài khoản
     * - Tổng user, admin, creator
     * - Tổng feedback
     * - Tổng doanh thu (nếu có bảng payments)
     * - 5 user mới nhất
     */
    public function index()
    {
        try {
            // ====== Tổng quan tài khoản ======
            $totalAccounts = DB::table('accounts')->count();
            $totalUsers    = DB::table('accounts')->where('ARole', 'user')->count();
            $totalAdmins   = DB::table('accounts')->where('ARole', 'admin')->count();
            $totalCreators = DB::table('accounts')->where('ARole', 'creator')->count();

            // ====== Feedback ======
            $totalFeedback = DB::table('feedback')->count();

            // ====== Doanh thu ======
            $totalRevenue = DB::table('payments')->sum('Amount') ?? 0;

            // ====== 5 tài khoản mới nhất ======
            $latestUsers = DB::table('accounts')
                ->select('AccountID', 'AName', 'Email', 'ARole', 'CreatedAt', 'Avatar')
                ->orderByDesc('CreatedAt')
                ->limit(5)
                ->get()
                ->map(function ($u) {
                    $u->Avatar = $u->Avatar ?: 'avatar.jpg';
                    $u->AvatarUrl = $u->Avatar === 'avatar.jpg'
                        ? asset('avatar.jpg')
                        : asset('storage/' . $u->Avatar);
                    return $u;
                });

            // ====== Approval status breakdown (optional) ======
            $approvalStats = DB::table('accounts')
                ->select('ApprovalStatus', DB::raw('COUNT(*) as total'))
                ->groupBy('ApprovalStatus')
                ->get();

            // ====== Trả kết quả ======
            return response()->json([
                'status' => true,
                'message' => 'Admin summary loaded successfully',
                'summary' => [
                    'total_accounts' => $totalAccounts,
                    'total_users'    => $totalUsers,
                    'total_admins'   => $totalAdmins,
                    'total_creators' => $totalCreators,
                    'total_feedback' => $totalFeedback,
                    'total_revenue'  => $totalRevenue,
                ],
                'latest_users' => $latestUsers,
                'approval_stats' => $approvalStats,
            ]);
        } catch (\Throwable $e) {
            \Log::error('ADMIN SUMMARY ERROR', ['msg' => $e->getMessage()]);
            return response()->json([
                'status' => false,
                'message' => 'Server error: ' . $e->getMessage(),
            ], 500);
        }
    }
}
