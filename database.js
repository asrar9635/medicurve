// ========== SHARED DATABASE MODULE ==========
// This file is used by both index.html (patient app) and admin.html (admin panel)
// Uses browser localStorage for data persistence (no backend required)

class MedicureDB {
    constructor() {
        this.dbName = 'medicureDB';
        this.data = {
            patients: [],
            assessments: [],
            doctors: [],
            adminUsers: [
                { email: 'admin@medicare.com', password: 'password123' }
            ]
        };
        this.init();
    }

    // ========== INITIALIZATION ==========
    /**
     * Initialize database from localStorage or create new
     */
    init() {
        const stored = localStorage.getItem(this.dbName);
        if (stored) {
            try {
                const data = JSON.parse(stored);
                this.data = data;
            } catch (e) {
                console.error('Error loading database', e);
                this.loadSampleData();
            }
        } else {
            this.loadSampleData();
        }
    }

    /**
     * Load sample/demo data if database is empty
     */
    loadSampleData() {
        if (this.data.patients.length === 0) {
            this.data.patients = [
                {
                    id: 1000,
                    name: 'John Doe',
                    age: 35,
                    mobile: '9876543210',
                    gender: 'male',
                    pregnant: false,
                    registeredDate: new Date().toLocaleDateString()
                },
                {
                    id: 1001,
                    name: 'Sarah Johnson',
                    age: 28,
                    mobile: '8765432109',
                    gender: 'female',
                    pregnant: false,
                    registeredDate: new Date().toLocaleDateString()
                },
                {
                    id: 1002,
                    name: 'Raj Patel',
                    age: 42,
                    mobile: '7654321098',
                    gender: 'male',
                    pregnant: false,
                    registeredDate: new Date().toLocaleDateString()
                }
            ];
        }

        if (this.data.doctors.length === 0) {
            this.data.doctors = [
                {
                    id: 2000,
                    name: 'Dr. Rajesh Kumar',
                    specialty: 'General Physician',
                    email: 'dr.rajesh@hospital.com',
                    phone: '9001234567',
                    location: 'Mumbai, Apollo Hospital',
                    experience: 15,
                    createdDate: new Date().toLocaleDateString()
                },
                {
                    id: 2001,
                    name: 'Dr. Priya Sharma',
                    specialty: 'Cardiologist',
                    email: 'dr.priya@hospital.com',
                    phone: '8901234567',
                    location: 'Delhi, Max Hospital',
                    experience: 12,
                    createdDate: new Date().toLocaleDateString()
                },
                {
                    id: 2002,
                    name: 'Dr. Amit Singh',
                    specialty: 'Pediatrician',
                    email: 'dr.amit@hospital.com',
                    phone: '7801234567',
                    location: 'Bangalore, Fortis Hospital',
                    experience: 10,
                    createdDate: new Date().toLocaleDateString()
                }
            ];
        }

        if (this.data.assessments.length === 0) {
            this.data.assessments = [
                {
                    id: 3000,
                    patientId: 1000,
                    patientName: 'John Doe',
                    symptoms: ['Fever', 'Cough'],
                    conditions: ['None'],
                    riskLevel: 'low',
                    date: new Date().toLocaleDateString(),
                    time: new Date().toLocaleTimeString(),
                    remedies: []
                }
            ];
        }

        this.save();
    }

    // ========== STORAGE MANAGEMENT ==========
    /**
     * Save database to localStorage
     */
    save() {
        try {
            localStorage.setItem(this.dbName, JSON.stringify(this.data));
            return true;
        } catch (e) {
            console.error('Error saving database', e);
            return false;
        }
    }

    /**
     * Get storage information
     */
    getStorageInfo() {
        const stored = localStorage.getItem(this.dbName);
        const sizeInBytes = stored ? stored.length : 0;
        const sizeInKB = (sizeInBytes / 1024).toFixed(2);
        return {
            sizeInBytes,
            sizeInKB,
            maxSize: '5000 KB (5MB)',
            percentUsed: ((sizeInBytes / (5 * 1024 * 1024)) * 100).toFixed(2)
        };
    }

    // ========== PATIENT OPERATIONS ==========
    /**
     * Add new patient
     * @param {Object} patientData - Patient information
     */
    addPatient(patientData) {
        const patient = {
            id: Date.now(),
            name: patientData.name,
            age: patientData.age,
            mobile: patientData.mobile,
            gender: patientData.gender,
            pregnant: patientData.pregnant || false,
            registeredDate: new Date().toLocaleDateString()
        };
        this.data.patients.push(patient);
        this.save();
        return patient;
    }

    /**
     * Get all patients
     */
    getPatients() {
        return this.data.patients;
    }

    /**
     * Get patient by ID
     * @param {number} id - Patient ID
     */
    getPatientById(id) {
        return this.data.patients.find(p => p.id === id);
    }

    /**
     * Update patient
     * @param {number} id - Patient ID
     * @param {Object} updates - Updated fields
     */
    updatePatient(id, updates) {
        const patient = this.data.patients.find(p => p.id === id);
        if (patient) {
            Object.assign(patient, updates);
            this.save();
            return patient;
        }
        return null;
    }

    /**
     * Delete patient and associated assessments
     * @param {number} id - Patient ID
     */
    deletePatient(id) {
        this.data.patients = this.data.patients.filter(p => p.id !== id);
        this.data.assessments = this.data.assessments.filter(a => a.patientId !== id);
        this.save();
        return true;
    }

    /**
     * Search patients by name or mobile
     * @param {string} query - Search query
     */
    searchPatients(query) {
        if (!query) return this.data.patients;
        return this.data.patients.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.mobile.includes(query)
        );
    }

    // ========== ASSESSMENT OPERATIONS ==========
    /**
     * Add new assessment
     * @param {Object} assessmentData - Assessment information
     */
    addAssessment(assessmentData) {
        const assessment = {
            id: Date.now(),
            patientId: assessmentData.patientId,
            patientName: assessmentData.patientName,
            symptoms: assessmentData.symptoms || [],
            conditions: assessmentData.conditions || [],
            riskLevel: assessmentData.riskLevel || 'low',
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString(),
            remedies: assessmentData.remedies || []
        };
        this.data.assessments.push(assessment);
        this.save();
        return assessment;
    }

    /**
     * Get all assessments
     */
    getAssessments() {
        return this.data.assessments;
    }

    /**
     * Get assessment by ID
     * @param {number} id - Assessment ID
     */
    getAssessmentById(id) {
        return this.data.assessments.find(a => a.id === id);
    }

    /**
     * Get assessments by patient ID
     * @param {number} patientId - Patient ID
     */
    getAssessmentsByPatientId(patientId) {
        return this.data.assessments.filter(a => a.patientId === patientId);
    }

    /**
     * Delete assessment
     * @param {number} id - Assessment ID
     */
    deleteAssessment(id) {
        this.data.assessments = this.data.assessments.filter(a => a.id !== id);
        this.save();
        return true;
    }

    /**
     * Search assessments by patient name or symptoms
     * @param {string} query - Search query
     */
    searchAssessments(query) {
        if (!query) return this.data.assessments;
        return this.data.assessments.filter(a =>
            a.patientName.toLowerCase().includes(query.toLowerCase()) ||
            a.symptoms.some(s => s.toLowerCase().includes(query.toLowerCase())) ||
            a.conditions.some(c => c.toLowerCase().includes(query.toLowerCase()))
        );
    }

    // ========== DOCTOR OPERATIONS ==========
    /**
     * Add new doctor
     * @param {Object} doctorData - Doctor information
     */
    addDoctor(doctorData) {
        const doctor = {
            id: Date.now(),
            name: doctorData.name,
            specialty: doctorData.specialty,
            email: doctorData.email,
            phone: doctorData.phone,
            location: doctorData.location,
            experience: doctorData.experience || 0,
            createdDate: new Date().toLocaleDateString()
        };
        this.data.doctors.push(doctor);
        this.save();
        return doctor;
    }

    /**
     * Get all doctors
     */
    getDoctors() {
        return this.data.doctors;
    }

    /**
     * Get doctor by ID
     * @param {number} id - Doctor ID
     */
    getDoctorById(id) {
        return this.data.doctors.find(d => d.id === id);
    }

    /**
     * Update doctor
     * @param {number} id - Doctor ID
     * @param {Object} updates - Updated fields
     */
    updateDoctor(id, updates) {
        const doctor = this.data.doctors.find(d => d.id === id);
        if (doctor) {
            Object.assign(doctor, updates);
            this.save();
            return doctor;
        }
        return null;
    }

    /**
     * Delete doctor
     * @param {number} id - Doctor ID
     */
    deleteDoctor(id) {
        this.data.doctors = this.data.doctors.filter(d => d.id !== id);
        this.save();
        return true;
    }

    /**
     * Search doctors by name, specialty, or location
     * @param {string} query - Search query
     */
    searchDoctors(query) {
        if (!query) return this.data.doctors;
        return this.data.doctors.filter(d =>
            d.name.toLowerCase().includes(query.toLowerCase()) ||
            d.specialty.toLowerCase().includes(query.toLowerCase()) ||
            d.location.toLowerCase().includes(query.toLowerCase()) ||
            d.email.toLowerCase().includes(query.toLowerCase())
        );
    }

    /**
     * Get doctors by specialty
     * @param {string} specialty - Doctor specialty
     */
    getDoctorsBySpecialty(specialty) {
        return this.data.doctors.filter(d =>
            d.specialty.toLowerCase() === specialty.toLowerCase()
        );
    }

    // ========== AUTHENTICATION ==========
    /**
     * Verify admin credentials
     * @param {string} email - Admin email
     * @param {string} password - Admin password
     */
    verifyAdmin(email, password) {
        return this.data.adminUsers.some(u =>
            u.email === email && u.password === password
        );
    }

    /**
     * Add new admin user
     * @param {string} email - Admin email
     * @param {string} password - Admin password
     */
    addAdmin(email, password) {
        const admin = { email, password };
        this.data.adminUsers.push(admin);
        this.save();
        return admin;
    }

    /**
     * Get all admin users
     */
    getAdmins() {
        return this.data.adminUsers;
    }

    // ========== STATISTICS ==========
    /**
     * Get dashboard statistics
     */
    getStats() {
        const today = new Date().toLocaleDateString();
        return {
            totalPatients: this.data.patients.length,
            totalAssessments: this.data.assessments.length,
            totalDoctors: this.data.doctors.length,
            todayAssessments: this.data.assessments.filter(a => a.date === today).length,
            highRiskAssessments: this.data.assessments.filter(a => a.riskLevel === 'high').length,
            mediumRiskAssessments: this.data.assessments.filter(a => a.riskLevel === 'medium').length,
            lowRiskAssessments: this.data.assessments.filter(a => a.riskLevel === 'low').length
        };
    }

    /**
     * Get patient assessment history
     * @param {number} patientId - Patient ID
     */
    getPatientAssessmentHistory(patientId) {
        return this.data.assessments.filter(a => a.patientId === patientId).sort((a, b) => {
            return new Date(b.date) - new Date(a.date);
        });
    }

    /**
     * Get assessments by risk level
     * @param {string} riskLevel - Risk level (low, medium, high)
     */
    getAssessmentsByRiskLevel(riskLevel) {
        return this.data.assessments.filter(a => a.riskLevel === riskLevel);
    }

    /**
     * Get assessments by date range
     * @param {string} startDate - Start date (YYYY-MM-DD)
     * @param {string} endDate - End date (YYYY-MM-DD)
     */
    getAssessmentsByDateRange(startDate, endDate) {
        return this.data.assessments.filter(a => {
            const assessmentDate = new Date(a.date);
            const start = new Date(startDate);
            const end = new Date(endDate);
            return assessmentDate >= start && assessmentDate <= end;
        });
    }

    /**
     * Get most common symptoms
     * @param {number} limit - Number of symptoms to return
     */
    getMostCommonSymptoms(limit = 10) {
        const symptoms = {};
        this.data.assessments.forEach(assessment => {
            assessment.symptoms.forEach(symptom => {
                symptoms[symptom] = (symptoms[symptom] || 0) + 1;
            });
        });
        return Object.entries(symptoms)
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([symptom, count]) => ({ symptom, count }));
    }

    /**
     * Get most common conditions
     * @param {number} limit - Number of conditions to return
     */
    getMostCommonConditions(limit = 10) {
        const conditions = {};
        this.data.assessments.forEach(assessment => {
            assessment.conditions.forEach(condition => {
                conditions[condition] = (conditions[condition] || 0) + 1;
            });
        });
        return Object.entries(conditions)
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([condition, count]) => ({ condition, count }));
    }

    // ========== DATA MANAGEMENT ==========
    /**
     * Export all data as JSON string
     */
    export() {
        return JSON.stringify(this.data, null, 2);
    }

    /**
     * Import data from JSON string
     * @param {string} jsonData - JSON data string
     */
    import(jsonData) {
        try {
            const imported = JSON.parse(jsonData);
            if (imported.patients && imported.assessments && imported.doctors && imported.adminUsers) {
                this.data = imported;
                this.save();
                return true;
            }
            return false;
        } catch (e) {
            console.error('Error importing data', e);
            return false;
        }
    }

    /**
     * Clear all data (keeping only admin users)
     */
    clearAll() {
        this.data = {
            patients: [],
            assessments: [],
            doctors: [],
            adminUsers: this.data.adminUsers
        };
        this.save();
        return true;
    }

    /**
     * Clear specific data type
     * @param {string} type - Type of data (patients, assessments, doctors)
     */
    clearDataType(type) {
        if (type === 'patients') {
            this.data.patients = [];
            this.data.assessments = [];
        } else if (type === 'assessments') {
            this.data.assessments = [];
        } else if (type === 'doctors') {
            this.data.doctors = [];
        }
        this.save();
        return true;
    }

    /**
     * Get complete database backup
     */
    getBackup() {
        return {
            timestamp: new Date().toISOString(),
            data: this.data
        };
    }

    /**
     * Restore from backup
     * @param {Object} backup - Backup object with data
     */
    restoreFromBackup(backup) {
        if (backup && backup.data) {
            this.data = backup.data;
            this.save();
            return true;
        }
        return false;
    }

    // ========== VALIDATION ==========
    /**
     * Validate patient data
     * @param {Object} patientData - Patient information
     */
    validatePatient(patientData) {
        const errors = [];
        if (!patientData.name || patientData.name.trim() === '') {
            errors.push('Patient name is required');
        }
        if (!patientData.age || patientData.age < 0 || patientData.age > 120) {
            errors.push('Invalid age');
        }
        if (!patientData.mobile || patientData.mobile.length !== 10) {
            errors.push('Mobile number must be 10 digits');
        }
        if (!patientData.gender || !['male', 'female'].includes(patientData.gender)) {
            errors.push('Invalid gender');
        }
        return { valid: errors.length === 0, errors };
    }

    /**
     * Validate doctor data
     * @param {Object} doctorData - Doctor information
     */
    validateDoctor(doctorData) {
        const errors = [];
        if (!doctorData.name || doctorData.name.trim() === '') {
            errors.push('Doctor name is required');
        }
        if (!doctorData.specialty || doctorData.specialty.trim() === '') {
            errors.push('Specialty is required');
        }
        if (!doctorData.email || !this.isValidEmail(doctorData.email)) {
            errors.push('Invalid email address');
        }
        if (!doctorData.phone || doctorData.phone.length < 10) {
            errors.push('Invalid phone number');
        }
        if (!doctorData.location || doctorData.location.trim() === '') {
            errors.push('Location is required');
        }
        return { valid: errors.length === 0, errors };
    }

    /**
     * Validate email format
     * @param {string} email - Email address
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // ========== UTILITY FUNCTIONS ==========
    /**
     * Get total number of records
     */
    getTotalRecords() {
        return {
            patients: this.data.patients.length,
            assessments: this.data.assessments.length,
            doctors: this.data.doctors.length,
            total: this.data.patients.length + this.data.assessments.length + this.data.doctors.length
        };
    }

    /**
     * Get database size
     */
    getDatabaseSize() {
        const sizeInBytes = JSON.stringify(this.data).length;
        return {
            bytes: sizeInBytes,
            kb: (sizeInBytes / 1024).toFixed(2),
            mb: (sizeInBytes / (1024 * 1024)).toFixed(4)
        };
    }

    /**
     * Check if database is healthy
     */
    checkHealth() {
        return {
            patientsCount: this.data.patients.length,
            assessmentsCount: this.data.assessments.length,
            doctorsCount: this.data.doctors.length,
            adminsCount: this.data.adminUsers.length,
            storageInfo: this.getStorageInfo(),
            timestamp: new Date().toISOString()
        };
    }
}

// ========== CREATE GLOBAL INSTANCE ==========
const medicureDB = new MedicureDB();

// ========== EXPOSE FOR DEBUGGING (Optional) ==========
// In browser console, you can access:
// medicureDB.getStats() - Get dashboard stats
// medicureDB.getPatients() - Get all patients
// medicureDB.getAssessments() - Get all assessments
// medicureDB.getDoctors() - Get all doctors
// medicureDB.export() - Export data
// medicureDB.checkHealth() - Check database health