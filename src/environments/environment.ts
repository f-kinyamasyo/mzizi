export const environment = {
  production: false,
  apiUrl: 'https://mobile-api-v3-sandbox.mzizi.co.ke', // change per env
  // API Endpoints configuration for easier switching between environments
  api: {
    baseUrl: 'https://mobile-api-v3-sandbox.mzizi.co.ke',
    endpoints: {
      // Auth endpoints
      auth: {
        sendOtp: '/api/teacher/send-otp',
        verifyOtp: '/api/teacher/token-verification',
        login: '/api/teacher/login',
        refreshToken: '/api/teacher/refresh-token',
        changePassword: '/api/teacher/change-password',
        sendVerificationCode: '/api/staff/SendVerificationCode',
        resetPassword: '/api/staff/ResetStaffPassword'
      },
      // Notification endpoints
      notifications: {
        list: '/api/teacher/notifications/list',
        mark: '/api/teacher/notifications/mark-notification',
        registerFCM: '/api/teacher/notifications/create-fcm-token'
      },
      // Chat/Communication endpoints
      chats: {
        allChats: '/api/teacher/chats/all-chats',
        details: '/api/teacher/chats/details',
        categories: '/api/teacher/chats/categories',
        save: '/api/teacher/chats/save',
        markAsRead: '/api/teacher/chats/mark-chat-conversation-as-read'
      },
      // Task endpoints
      tasks: {
        durationTypes: '/api/teacher/tasks/duration-type',
        filterOptions: '/api/teacher/tasks/filter-options',
        periodTypes: '/api/teacher/tasks/period-type',
        staffList: '/api/teacher/tasks/staff-list',
        priorityLevels: '/api/teacher/tasks/priority-levels',
        all: '/api/teacher/tasks/all',
        details: '/api/teacher/tasks/details',
        documents: '/api/teacher/tasks/documents',
        comments: '/api/teacher/tasks/comments',
        save: '/api/teacher/tasks/save',
        saveComment: '/api/teacher/tasks/comment/save',
        reassign: '/api/teacher/tasks/re-assign',
        updateStatus: '/api/teacher/tasks/update-status'
      },
      // Dashboard endpoints
      dashboard: {
        schoolAccess: '/api/teacher/dashboard/schoolaccess'
      },
      // Diary endpoints
      diary: {
        list: '/api/teacher/diary/list',
        create: '/api/teacher/diary/create'
      },
      // Workplan endpoints
      workplan: {
        list: '/api/teacher/workplans',
        detail: '/api/teacher/workplans/detail'
      },
      // Teacher Profile endpoints
      profile: {
        get: '/api/teacher/profile',
        qualifications: '/api/teacher/qualifications',
        subjects: '/api/teacher/subjects',
        update: '/api/teacher/profile',
        uploadPicture: '/api/teacher/profile/upload-picture'
      },
      // Scheme of Work endpoints
      schemeOfWork: {
        list: '/api/teacher/scheme-of-work',
        detail: '/api/teacher/scheme-of-work/detail',
        create: '/api/teacher/scheme-of-work',
        update: '/api/teacher/scheme-of-work',
        delete: '/api/teacher/scheme-of-work',
        publish: '/api/teacher/scheme-of-work/publish'
      },
      // Lesson Tracker endpoints
      lessonTracker: {
        list: '/api/teacher/lesson-tracker',
        detail: '/api/teacher/lesson-tracker/detail',
        create: '/api/teacher/lesson-tracker',
        update: '/api/teacher/lesson-tracker',
        delete: '/api/teacher/lesson-tracker'
      },
      // Grading endpoints
      grading: {
        gradeScale: '/api/teacher/grading/grade-scale',
        list: '/api/teacher/grading/grades',
        detail: '/api/teacher/grading/grades/detail',
        save: '/api/teacher/grading/grades',
        bulkSave: '/api/teacher/grading/grades/bulk',
        publish: '/api/teacher/grading/grades/publish',
        download: '/api/teacher/grading/grades/download'
      },
      // Teacher Workspace endpoints
      workspace: {
        items: '/api/teacher/workspace/items',
        folders: '/api/teacher/workspace/folders',
        upload: '/api/teacher/workspace/upload',
        delete: '/api/teacher/workspace/files',
        share: '/api/teacher/workspace/files/share',
        stats: '/api/teacher/workspace/stats',
        download: '/api/teacher/workspace/files/download'
      }
    }
  }
};
