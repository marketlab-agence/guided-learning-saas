// Application constants
export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
};

export const COURSE_SOURCE_TYPES = {
  MANUAL: 'manual',
  AI_GENERATED: 'ai-generated',
  VIDEO_BASED: 'video-based',
};

export const QUIZ_PASS_THRESHOLD = 0.7; // 70% pass requirement

export const VIDEO_PLATFORMS = {
  YOUTUBE: 'youtube',
  VIMEO: 'vimeo',
  OTHER: 'other',
};

export const PAYMENT_PROVIDERS = {
  STRIPE: 'stripe',
  PAYPAL: 'paypal',
};

export const CERTIFICATE_FORMATS = {
  PDF: 'pdf',
  JPG: 'jpg',
};

export const API_ENDPOINTS = {
  USERS: '/users',
  COURSES: '/courses',
  ENROLLMENTS: '/enrollments',
  PROGRESS: '/progress',
};