// Private Database API Service
const API_BASE_URL = process.env.REACT_APP_PRIVATE_DB_API_URL;
const API_KEY = process.env.REACT_APP_PRIVATE_DB_API_KEY;

class PrivateDatabaseService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.apiKey = API_KEY;
  }

  async makeRequest(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Private Database API Error:', error);
      throw error;
    }
  }

  // User operations
  async createUser(userData) {
    return this.makeRequest('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getUserByFirebaseUid(firebaseUid) {
    return this.makeRequest(`/users/firebase/${firebaseUid}`);
  }

  async updateUser(userId, userData) {
    return this.makeRequest(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  // Course operations
  async getCourses() {
    return this.makeRequest('/courses');
  }

  async getCourse(courseId) {
    return this.makeRequest(`/courses/${courseId}`);
  }

  async createCourse(courseData) {
    return this.makeRequest('/courses', {
      method: 'POST',
      body: JSON.stringify(courseData),
    });
  }

  async updateCourse(courseId, courseData) {
    return this.makeRequest(`/courses/${courseId}`, {
      method: 'PUT',
      body: JSON.stringify(courseData),
    });
  }

  async deleteCourse(courseId) {
    return this.makeRequest(`/courses/${courseId}`, {
      method: 'DELETE',
    });
  }

  // Enrollment operations
  async getEnrollments(userId) {
    return this.makeRequest(`/enrollments/user/${userId}`);
  }

  async createEnrollment(enrollmentData) {
    return this.makeRequest('/enrollments', {
      method: 'POST',
      body: JSON.stringify(enrollmentData),
    });
  }

  async updateEnrollmentProgress(enrollmentId, progressData) {
    return this.makeRequest(`/enrollments/${enrollmentId}/progress`, {
      method: 'PUT',
      body: JSON.stringify(progressData),
    });
  }
}

export const privateDatabaseService = new PrivateDatabaseService();
export default privateDatabaseService;