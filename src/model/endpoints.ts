export const endpoints = {
  auth: {
    signup: "/auth/signup",
    login: "/auth/login",
    google: "/auth/google",
    forgotPassword: "/auth/forgot-password",
    verifyOtp: "/auth/verify-email",
    verifyForgotPasswordOtp: "/auth/verify-forget-password",
    changePassword: "/auth/change-password",
    logout: "/auth/logout",
    resetPassword: "/auth/reset-password",
    resendOtp: "/auth/resend-otp/:userId",
    logoutAll: "/auth/logout",
  },
  user: {
    profile: "/user/my-profile",
    publicProfile: "/user/:userId",
    updateProfile: "/user/update-me",
    deleteAccount: "/user/delete-me",
    updatePassword: "/auth/change-password/:userId",
  },
  blog: {
    all: "/blog/all",
    myBlogs: "/blog/my-blogs",
    create: "/blog/create",
    edit: "/blog/edit/:blogId",
    likeStatus: "/blog/status/:blogId",
    delete: "/blog/delete/:blogId",
  },
  contact: {
    create: "/contact",
    all: "/contact",
  },
  review: {
    all: "/review/:blogId",
    create: "/review/:blogId",
    delete: "/review/:reviewId",
  },
};
