const { error } = await supabase.auth.updateUser({
  password: newPassword,
});