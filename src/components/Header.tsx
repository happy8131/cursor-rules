
import React from 'react';
import { LogOut } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { cleanupAuthState } from '@/utils/authUtils';

export const Header = () => {
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      // Clean up auth state first
      cleanupAuthState();
      
      // Attempt global sign out (fallback if it fails)
      try {
        await supabase.auth.signOut({ scope: 'global' });
      } catch (err) {
        // Continue even if this fails
        console.log('Global signout failed, continuing with local cleanup');
      }
      
      toast({
        title: "로그아웃 완료",
        description: "안전하게 로그아웃되었습니다.",
      });
      
      // Force page refresh to ensure clean state
      window.location.href = '/auth';
    } catch (error: any) {
      console.error('Logout error:', error);
      
      // Even if logout fails, clean up and redirect
      cleanupAuthState();
      
      toast({
        title: "로그아웃 완료",
        description: "로그아웃되었습니다.",
      });
      
      window.location.href = '/auth';
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl">💰</div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            지출 관리
          </h1>
        </div>
        
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut size={18} />
          <span className="font-medium">로그아웃</span>
        </button>
      </div>
    </header>
  );
};
