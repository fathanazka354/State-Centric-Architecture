import { AppDispatch } from "@/store";
import { removeToken } from "@/shared/hooks/storage";
import { resetExpense } from "@/features/expense/store/expense.slice";
import { logout } from "@/features/auth/store";

export const handleLogout = async (dispatch: AppDispatch) => {
  await removeToken();
  dispatch(resetExpense());
  dispatch(logout());
};