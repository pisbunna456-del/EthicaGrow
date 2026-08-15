export type Lang = 'km' | 'en';
export const txt = {
  km: {
    app: 'EthicaGrow', subtitle: 'ប្រព័ន្ធវាយតម្លៃ និងអភិវឌ្ឍចរិតលក្ខណៈសិស្ស',
    studentLogin: 'សិស្សចូលប្រព័ន្ធ', studentId: 'លេខសម្គាល់សិស្ស', pin: 'លេខកូដសម្ងាត់', login: 'ចូលប្រព័ន្ធ',
    teacher: 'គ្រូ / អ្នកគ្រប់គ្រង', selfAssessment: 'ការវាយតម្លៃខ្លួនឯង', scenario: 'ស្ថានភាពសីលធម៌', submit: 'បញ្ជូនចម្លើយ',
    logout: 'ចាកចេញ', welcome: 'សូមស្វាគមន៍', never: 'មិនដែល', rarely: 'កម្រ', sometimes: 'ពេលខ្លះ', often: 'ញឹកញាប់', always: 'ជានិច្ច',
    required: 'សូមឆ្លើយសំណួរទាំងអស់មុនបញ្ជូន។', submitted: 'បានបញ្ជូនចម្លើយរួចរាល់។',
    teacherDashboard: 'ផ្ទាំងគ្រប់គ្រងគ្រូ', accessCode: 'លេខកូដគ្រូ', openDashboard: 'បើកផ្ទាំងគ្រប់គ្រង', responses: 'ចម្លើយសិស្ស',
    noResponses: 'មិនទាន់មានចម្លើយសិស្ស។', score: 'ពិន្ទុមធ្យម', student: 'សិស្ស', date: 'កាលបរិច្ឆេទ', view: 'មើលលម្អិត'
  },
  en: {
    app: 'EthicaGrow', subtitle: 'Student Character & Ethical Development System',
    studentLogin: 'Student Login', studentId: 'Student ID', pin: 'Access PIN', login: 'Log in',
    teacher: 'Teacher / Admin', selfAssessment: 'Self-Assessment', scenario: 'Ethical Scenario', submit: 'Submit Answers',
    logout: 'Log out', welcome: 'Welcome', never: 'Never', rarely: 'Rarely', sometimes: 'Sometimes', often: 'Often', always: 'Always',
    required: 'Please answer all required questions before submitting.', submitted: 'Your answers were submitted successfully.',
    teacherDashboard: 'Teacher Dashboard', accessCode: 'Teacher Access Code', openDashboard: 'Open Dashboard', responses: 'Student Responses',
    noResponses: 'No student responses yet.', score: 'Average Score', student: 'Student', date: 'Date', view: 'View details'
  }
} as const;
