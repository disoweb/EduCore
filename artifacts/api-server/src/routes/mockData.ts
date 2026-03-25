export const branches = [
  {
    id: "br-1",
    name: "Victoria Island Branch",
    code: "HIS-VI",
    address: "15 Adeola Odeku Street",
    city: "Victoria Island",
    state: "Lagos",
    phone: "0801-234-5678",
    email: "vi@heritageinternational.edu.ng",
    principal: "Dr. Chukwuemeka Okafor",
    sections: ["Nursery", "Primary", "JSS", "SSS"],
    studentCount: 842,
    staffCount: 78,
    status: "active",
  },
  {
    id: "br-2",
    name: "Lekki Branch",
    code: "HIS-LK",
    address: "7 Admiralty Way, Lekki Phase 1",
    city: "Lekki",
    state: "Lagos",
    phone: "0802-345-6789",
    email: "lekki@heritageinternational.edu.ng",
    principal: "Mrs. Adaeze Nwosu",
    sections: ["Nursery", "Primary", "JSS"],
    studentCount: 612,
    staffCount: 54,
    status: "active",
  },
  {
    id: "br-3",
    name: "Ikeja Branch",
    code: "HIS-IK",
    address: "22 Allen Avenue",
    city: "Ikeja",
    state: "Lagos",
    phone: "0803-456-7890",
    email: "ikeja@heritageinternational.edu.ng",
    principal: "Mr. Babatunde Adeyemi",
    sections: ["Primary", "JSS", "SSS"],
    studentCount: 534,
    staffCount: 48,
    status: "active",
  },
  {
    id: "br-4",
    name: "Abuja Branch",
    code: "HIS-ABJ",
    address: "Plot 1234, Wuse Zone 2",
    city: "Abuja",
    state: "FCT",
    phone: "0804-567-8901",
    email: "abuja@heritageinternational.edu.ng",
    principal: "Dr. Fatima Abdullahi",
    sections: ["Nursery", "Primary", "JSS", "SSS"],
    studentCount: 398,
    staffCount: 36,
    status: "active",
  },
];

export const classes = [
  { id: "cls-1", name: "Nursery 1", section: "Nursery", branchId: "br-1", branchName: "Victoria Island Branch", classTeacherId: "st-5", classTeacherName: "Mrs. Grace Osei", studentCount: 28, capacity: 30, subjects: ["English", "Mathematics", "Art & Craft", "Music"], room: "Room N1" },
  { id: "cls-2", name: "Nursery 2", section: "Nursery", branchId: "br-1", branchName: "Victoria Island Branch", classTeacherId: "st-6", classTeacherName: "Miss Janet Uche", studentCount: 26, capacity: 30, subjects: ["English", "Mathematics", "Art & Craft", "Music"], room: "Room N2" },
  { id: "cls-3", name: "Primary 1", section: "Primary", branchId: "br-1", branchName: "Victoria Island Branch", classTeacherId: "st-7", classTeacherName: "Mr. John Akpan", studentCount: 35, capacity: 40, subjects: ["English Language", "Mathematics", "Basic Science", "Social Studies", "CRK"], room: "Room P1A" },
  { id: "cls-4", name: "Primary 4", section: "Primary", branchId: "br-1", branchName: "Victoria Island Branch", classTeacherId: "st-8", classTeacherName: "Mrs. Ngozi Eze", studentCount: 38, capacity: 40, subjects: ["English Language", "Mathematics", "Basic Science", "Social Studies", "Agricultural Science"], room: "Room P4A" },
  { id: "cls-5", name: "JSS 1", section: "JSS", branchId: "br-1", branchName: "Victoria Island Branch", classTeacherId: "st-3", classTeacherName: "Mr. Emeka Chukwu", studentCount: 42, capacity: 45, subjects: ["English Language", "Mathematics", "Basic Science", "Social Studies", "Basic Technology", "CRK", "French", "Agricultural Science"], room: "Room J1A" },
  { id: "cls-6", name: "JSS 2", section: "JSS", branchId: "br-1", branchName: "Victoria Island Branch", classTeacherId: "st-9", classTeacherName: "Mrs. Amaka Obi", studentCount: 40, capacity: 45, subjects: ["English Language", "Mathematics", "Basic Science", "Social Studies", "Basic Technology", "CRK", "French"], room: "Room J2A" },
  { id: "cls-7", name: "JSS 3", section: "JSS", branchId: "br-1", branchName: "Victoria Island Branch", classTeacherId: "st-10", classTeacherName: "Mr. Seun Adesanya", studentCount: 38, capacity: 45, subjects: ["English Language", "Mathematics", "Basic Science", "Social Studies", "Basic Technology", "CRK", "French", "Civic Education"], room: "Room J3A" },
  { id: "cls-8", name: "SSS 1", section: "SSS", branchId: "br-1", branchName: "Victoria Island Branch", classTeacherId: "st-1", classTeacherName: "Mr. Ifeanyi Okonkwo", studentCount: 45, capacity: 50, subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology", "Geography", "Economics", "Government", "Civic Education"], room: "Room S1A" },
  { id: "cls-9", name: "SSS 2", section: "SSS", branchId: "br-1", branchName: "Victoria Island Branch", classTeacherId: "st-11", classTeacherName: "Dr. Chidi Okafor", studentCount: 43, capacity: 50, subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology", "Economics", "Government", "Literature in English"], room: "Room S2A" },
  { id: "cls-10", name: "SSS 3", section: "SSS", branchId: "br-1", branchName: "Victoria Island Branch", classTeacherId: "st-12", classTeacherName: "Mrs. Yetunde Babatunde", studentCount: 41, capacity: 50, subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology", "Economics", "Government", "Literature in English"], room: "Room S3A" },
];

export const students = [
  { id: "stu-1", studentId: "HIS/2024/001", firstName: "Adaeze", lastName: "Okonkwo", dateOfBirth: "2008-03-15", gender: "Female", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", classId: "cls-8", className: "SSS 1", section: "SSS", term: "First Term", session: "2024/2025", parentName: "Mr. Chukwuemeka Okonkwo", parentPhone: "0801-111-2222", parentEmail: "c.okonkwo@gmail.com", address: "14 Bourdillon Road, Ikoyi, Lagos", admissionDate: "2019-09-01", status: "active", bloodGroup: "O+", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Anambra", lga: "Onitsha North" },
  { id: "stu-2", studentId: "HIS/2024/002", firstName: "Emeka", lastName: "Nwosu", dateOfBirth: "2007-07-22", gender: "Male", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", classId: "cls-9", className: "SSS 2", section: "SSS", term: "First Term", session: "2024/2025", parentName: "Mrs. Chioma Nwosu", parentPhone: "0802-222-3333", parentEmail: "chioma.nwosu@yahoo.com", address: "5 Kingsway Road, Ikoyi, Lagos", admissionDate: "2018-09-01", status: "active", bloodGroup: "A+", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Imo", lga: "Owerri Municipal" },
  { id: "stu-3", studentId: "HIS/2024/003", firstName: "Fatima", lastName: "Abdullahi", dateOfBirth: "2009-11-08", gender: "Female", photo: "", branchId: "br-4", branchName: "Abuja Branch", classId: "cls-8", className: "SSS 1", section: "SSS", term: "First Term", session: "2024/2025", parentName: "Alhaji Musa Abdullahi", parentPhone: "0803-333-4444", parentEmail: "musa.abdullahi@hotmail.com", address: "Plot 456, Garki Area 11, Abuja", admissionDate: "2020-09-01", status: "active", bloodGroup: "B+", religion: "Islam", nationality: "Nigerian", stateOfOrigin: "Kano", lga: "Kano Municipal" },
  { id: "stu-4", studentId: "HIS/2024/004", firstName: "Chidinma", lastName: "Eze", dateOfBirth: "2010-01-30", gender: "Female", photo: "", branchId: "br-2", branchName: "Lekki Branch", classId: "cls-6", className: "JSS 2", section: "JSS", term: "First Term", session: "2024/2025", parentName: "Dr. Obiora Eze", parentPhone: "0804-444-5555", parentEmail: "obiora.eze@gmail.com", address: "23 Lekki Gardens Estate, Lekki", admissionDate: "2021-09-01", status: "active", bloodGroup: "AB+", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Enugu", lga: "Enugu East" },
  { id: "stu-5", studentId: "HIS/2024/005", firstName: "Babajide", lastName: "Adeyemi", dateOfBirth: "2008-05-12", gender: "Male", photo: "", branchId: "br-3", branchName: "Ikeja Branch", classId: "cls-8", className: "SSS 1", section: "SSS", term: "First Term", session: "2024/2025", parentName: "Chief Bola Adeyemi", parentPhone: "0805-555-6666", parentEmail: "bola.adeyemi@business.ng", address: "7 Oregun Road, Ikeja, Lagos", admissionDate: "2019-09-01", status: "active", bloodGroup: "O-", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Ogun", lga: "Abeokuta South" },
  { id: "stu-6", studentId: "HIS/2024/006", firstName: "Zainab", lastName: "Ibrahim", dateOfBirth: "2011-09-18", gender: "Female", photo: "", branchId: "br-4", branchName: "Abuja Branch", classId: "cls-5", className: "JSS 1", section: "JSS", term: "First Term", session: "2024/2025", parentName: "Mallam Ibrahim Sani", parentPhone: "0806-666-7777", parentEmail: "ibrahim.sani@yahoo.com", address: "Plot 789, Maitama, Abuja", admissionDate: "2022-09-01", status: "active", bloodGroup: "A-", religion: "Islam", nationality: "Nigerian", stateOfOrigin: "Kaduna", lga: "Kaduna North" },
  { id: "stu-7", studentId: "HIS/2024/007", firstName: "Tunde", lastName: "Fashola", dateOfBirth: "2007-12-03", gender: "Male", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", classId: "cls-10", className: "SSS 3", section: "SSS", term: "First Term", session: "2024/2025", parentName: "Mrs. Folake Fashola", parentPhone: "0807-777-8888", parentEmail: "folake.fashola@gmail.com", address: "2 Bishop Oluwole Street, VI, Lagos", admissionDate: "2017-09-01", status: "active", bloodGroup: "B-", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Lagos", lga: "Eti-Osa" },
  { id: "stu-8", studentId: "HIS/2024/008", firstName: "Ngozi", lastName: "Ugwuanyi", dateOfBirth: "2012-04-25", gender: "Female", photo: "", branchId: "br-2", branchName: "Lekki Branch", classId: "cls-3", className: "Primary 1", section: "Primary", term: "First Term", session: "2024/2025", parentName: "Mr. Kenneth Ugwuanyi", parentPhone: "0808-888-9999", parentEmail: "k.ugwuanyi@company.com", address: "15 Palm Springs, Lekki", admissionDate: "2023-09-01", status: "active", bloodGroup: "O+", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Enugu", lga: "Igbo-Eze North" },
  { id: "stu-9", studentId: "HIS/2024/009", firstName: "Abubakar", lastName: "Bello", dateOfBirth: "2008-08-14", gender: "Male", photo: "", branchId: "br-4", branchName: "Abuja Branch", classId: "cls-9", className: "SSS 2", section: "SSS", term: "First Term", session: "2024/2025", parentName: "Alhaja Ramatu Bello", parentPhone: "0809-999-0000", parentEmail: "r.bello@gmail.com", address: "Block 4, Asokoro, Abuja", admissionDate: "2018-09-01", status: "active", bloodGroup: "A+", religion: "Islam", nationality: "Nigerian", stateOfOrigin: "Sokoto", lga: "Sokoto North" },
  { id: "stu-10", studentId: "HIS/2024/010", firstName: "Ifeoma", lastName: "Obi", dateOfBirth: "2010-06-07", gender: "Female", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", classId: "cls-6", className: "JSS 2", section: "JSS", term: "First Term", session: "2024/2025", parentName: "Mr. Chika Obi", parentPhone: "0810-000-1111", parentEmail: "chika.obi@bank.com", address: "19 Akin Adesola Street, VI, Lagos", admissionDate: "2021-09-01", status: "active", bloodGroup: "AB-", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Delta", lga: "Oshimili South" },
  { id: "stu-11", studentId: "HIS/2024/011", firstName: "Samuel", lastName: "Duru", dateOfBirth: "2013-02-19", gender: "Male", photo: "", branchId: "br-3", branchName: "Ikeja Branch", classId: "cls-3", className: "Primary 1", section: "Primary", term: "First Term", session: "2024/2025", parentName: "Mrs. Blessing Duru", parentPhone: "0811-111-2222", parentEmail: "blessing.duru@gmail.com", address: "56 Allen Avenue, Ikeja", admissionDate: "2023-09-01", status: "active", bloodGroup: "O+", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Imo", lga: "Njaba" },
  { id: "stu-12", studentId: "HIS/2024/012", firstName: "Hauwa", lastName: "Musa", dateOfBirth: "2011-10-31", gender: "Female", photo: "", branchId: "br-4", branchName: "Abuja Branch", classId: "cls-5", className: "JSS 1", section: "JSS", term: "First Term", session: "2024/2025", parentName: "Mallam Suleiman Musa", parentPhone: "0812-222-3333", parentEmail: "s.musa@ministry.gov.ng", address: "Gwarinpa Estate, Abuja", admissionDate: "2022-09-01", status: "active", bloodGroup: "B+", religion: "Islam", nationality: "Nigerian", stateOfOrigin: "Borno", lga: "Maiduguri" },
  { id: "stu-13", studentId: "HIS/2024/013", firstName: "Oluwafemi", lastName: "Ajayi", dateOfBirth: "2007-03-28", gender: "Male", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", classId: "cls-10", className: "SSS 3", section: "SSS", term: "First Term", session: "2024/2025", parentName: "Mr. Adewale Ajayi", parentPhone: "0813-333-4444", parentEmail: "a.ajayi@lagos.gov.ng", address: "3 Ozumba Mbadiwe, VI, Lagos", admissionDate: "2017-09-01", status: "active", bloodGroup: "A-", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Osun", lga: "Osogbo" },
  { id: "stu-14", studentId: "HIS/2024/014", firstName: "Kelechi", lastName: "Onyekachi", dateOfBirth: "2009-07-16", gender: "Male", photo: "", branchId: "br-2", branchName: "Lekki Branch", classId: "cls-7", className: "JSS 3", section: "JSS", term: "First Term", session: "2024/2025", parentName: "Dr. Nkechi Onyekachi", parentPhone: "0814-444-5555", parentEmail: "n.onyekachi@hospital.ng", address: "Palm City Estate, Lekki Phase 2", admissionDate: "2020-09-01", status: "active", bloodGroup: "O+", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Abia", lga: "Aba North" },
  { id: "stu-15", studentId: "HIS/2024/015", firstName: "Taiwo", lastName: "Olatunji", dateOfBirth: "2015-01-05", gender: "Female", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", classId: "cls-1", className: "Nursery 1", section: "Nursery", term: "First Term", session: "2024/2025", parentName: "Mr. Kunle Olatunji", parentPhone: "0815-555-6666", parentEmail: "k.olatunji@oando.ng", address: "10 Bankole Oki Close, Ikoyi", admissionDate: "2023-09-01", status: "active", bloodGroup: "A+", religion: "Christianity", nationality: "Nigerian", stateOfOrigin: "Ekiti", lga: "Ado-Ekiti" },
];

export const staff = [
  { id: "st-1", staffId: "HIS/STF/001", firstName: "Ifeanyi", lastName: "Okonkwo", email: "i.okonkwo@heritageinternational.edu.ng", phone: "0801-001-0001", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", role: "Teacher", department: "Sciences", qualification: "B.Sc Physics, PGDE", subjects: ["Physics", "Mathematics"], classes: ["SSS 1", "SSS 2"], employmentDate: "2015-09-01", salary: 350000, status: "active", address: "25 Awolowo Road, Ikoyi", gender: "Male", dateOfBirth: "1985-04-12" },
  { id: "st-2", staffId: "HIS/STF/002", firstName: "Blessing", lastName: "Okoro", email: "b.okoro@heritageinternational.edu.ng", phone: "0802-002-0002", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", role: "Teacher", department: "Languages", qualification: "B.A English, M.Ed", subjects: ["English Language", "Literature in English"], classes: ["SSS 2", "SSS 3"], employmentDate: "2016-01-10", salary: 380000, status: "active", address: "8 Parkview Estate, Ikoyi", gender: "Female", dateOfBirth: "1983-08-25" },
  { id: "st-3", staffId: "HIS/STF/003", firstName: "Emeka", lastName: "Chukwu", email: "e.chukwu@heritageinternational.edu.ng", phone: "0803-003-0003", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", role: "Teacher", department: "Social Sciences", qualification: "B.Sc Economics, PGDE", subjects: ["Economics", "Civic Education"], classes: ["JSS 1", "SSS 1"], employmentDate: "2017-09-05", salary: 300000, status: "active", address: "14 Gerard Road, Ikoyi", gender: "Male", dateOfBirth: "1987-11-30" },
  { id: "st-4", staffId: "HIS/STF/004", firstName: "Amina", lastName: "Yusuf", email: "a.yusuf@heritageinternational.edu.ng", phone: "0804-004-0004", photo: "", branchId: "br-4", branchName: "Abuja Branch", role: "Teacher", department: "Sciences", qualification: "B.Sc Chemistry, M.Sc", subjects: ["Chemistry", "Biology"], classes: ["SSS 1", "SSS 2", "SSS 3"], employmentDate: "2018-01-15", salary: 420000, status: "active", address: "Wuse II, Abuja", gender: "Female", dateOfBirth: "1982-03-17" },
  { id: "st-5", staffId: "HIS/STF/005", firstName: "Grace", lastName: "Osei", email: "g.osei@heritageinternational.edu.ng", phone: "0805-005-0005", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", role: "Teacher", department: "Early Childhood", qualification: "NCE, B.Ed Early Childhood", subjects: ["English", "Mathematics", "Art & Craft"], classes: ["Nursery 1"], employmentDate: "2019-09-01", salary: 250000, status: "active", address: "Victoria Island, Lagos", gender: "Female", dateOfBirth: "1990-06-22" },
  { id: "st-6", staffId: "HIS/STF/006", firstName: "Funmilayo", lastName: "Adebisi", email: "f.adebisi@heritageinternational.edu.ng", phone: "0806-006-0006", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", role: "Admin Officer", department: "Administration", qualification: "B.A Public Administration", subjects: [], classes: [], employmentDate: "2016-03-01", salary: 280000, status: "active", address: "Surulere, Lagos", gender: "Female", dateOfBirth: "1988-12-10" },
  { id: "st-7", staffId: "HIS/STF/007", firstName: "John", lastName: "Akpan", email: "j.akpan@heritageinternational.edu.ng", phone: "0807-007-0007", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", role: "Teacher", department: "Primary Education", qualification: "NCE, B.Ed Primary Education", subjects: ["English Language", "Mathematics", "Basic Science"], classes: ["Primary 1", "Primary 2"], employmentDate: "2020-09-01", salary: 270000, status: "active", address: "Yaba, Lagos", gender: "Male", dateOfBirth: "1991-05-18" },
  { id: "st-8", staffId: "HIS/STF/008", firstName: "Ngozi", lastName: "Eze", email: "ngozi.eze@heritageinternational.edu.ng", phone: "0808-008-0008", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", role: "Teacher", department: "Primary Education", qualification: "B.Ed", subjects: ["English Language", "Mathematics", "Social Studies"], classes: ["Primary 4", "Primary 5"], employmentDate: "2018-09-01", salary: 290000, status: "active", address: "Gbagada, Lagos", gender: "Female", dateOfBirth: "1989-09-03" },
  { id: "st-9", staffId: "HIS/STF/009", firstName: "Segun", lastName: "Adewale", email: "s.adewale@heritageinternational.edu.ng", phone: "0809-009-0009", photo: "", branchId: "br-2", branchName: "Lekki Branch", role: "Teacher", department: "Sciences", qualification: "B.Sc Biology, PGDE", subjects: ["Biology", "Agricultural Science"], classes: ["JSS 2", "JSS 3", "SSS 1"], employmentDate: "2019-01-07", salary: 310000, status: "active", address: "Lekki Phase 1, Lagos", gender: "Male", dateOfBirth: "1986-02-14" },
  { id: "st-10", staffId: "HIS/STF/010", firstName: "Hadiza", lastName: "Mohammed", email: "h.mohammed@heritageinternational.edu.ng", phone: "0810-010-0010", photo: "", branchId: "br-4", branchName: "Abuja Branch", role: "Bursar", department: "Finance", qualification: "B.Sc Accounting, ACA", subjects: [], classes: [], employmentDate: "2017-04-01", salary: 450000, status: "active", address: "Garki, Abuja", gender: "Female", dateOfBirth: "1984-07-28" },
  { id: "st-11", staffId: "HIS/STF/011", firstName: "Chidi", lastName: "Okafor", email: "c.okafor@heritageinternational.edu.ng", phone: "0811-011-0011", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", role: "HOD Sciences", department: "Sciences", qualification: "M.Sc Physics, Ph.D", subjects: ["Physics", "Further Mathematics"], classes: ["SSS 2", "SSS 3"], employmentDate: "2014-09-01", salary: 520000, status: "active", address: "Ikoyi, Lagos", gender: "Male", dateOfBirth: "1979-11-15" },
  { id: "st-12", staffId: "HIS/STF/012", firstName: "Yetunde", lastName: "Babatunde", email: "y.babatunde@heritageinternational.edu.ng", phone: "0812-012-0012", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", role: "Teacher", department: "Humanities", qualification: "B.A History, PGDE", subjects: ["Government", "History"], classes: ["SSS 3"], employmentDate: "2015-01-12", salary: 330000, status: "active", address: "Ajah, Lagos", gender: "Female", dateOfBirth: "1986-04-20" },
  { id: "st-13", staffId: "HIS/STF/013", firstName: "Ibrahim", lastName: "Garba", email: "i.garba@heritageinternational.edu.ng", phone: "0813-013-0013", photo: "", branchId: "br-4", branchName: "Abuja Branch", role: "Librarian", department: "Library", qualification: "B.Lib.Sc", subjects: [], classes: [], employmentDate: "2016-09-05", salary: 260000, status: "active", address: "Maitama, Abuja", gender: "Male", dateOfBirth: "1988-08-11" },
  { id: "st-14", staffId: "HIS/STF/014", firstName: "Josephine", lastName: "Alabi", email: "j.alabi@heritageinternational.edu.ng", phone: "0814-014-0014", photo: "", branchId: "br-3", branchName: "Ikeja Branch", role: "School Nurse", department: "Health", qualification: "RN, B.Sc Nursing", subjects: [], classes: [], employmentDate: "2018-06-01", salary: 320000, status: "active", address: "Maryland, Lagos", gender: "Female", dateOfBirth: "1987-01-25" },
  { id: "st-15", staffId: "HIS/STF/015", firstName: "Emeka", lastName: "Obiora", email: "e.obiora@heritageinternational.edu.ng", phone: "0815-015-0015", photo: "", branchId: "br-1", branchName: "Victoria Island Branch", role: "IT Coordinator", department: "ICT", qualification: "B.Sc Computer Science", subjects: ["Computer Studies", "ICT"], classes: ["JSS 1", "JSS 2", "JSS 3"], employmentDate: "2020-01-06", salary: 380000, status: "active", address: "Oniru, Lagos", gender: "Male", dateOfBirth: "1990-10-08" },
];

export const admissions = [
  { id: "adm-1", applicationNo: "HIS/ADM/2025/001", applicantName: "Chioma Osei", dateOfBirth: "2014-03-12", gender: "Female", appliedFor: "Primary 2", section: "Primary", branchId: "br-1", branchName: "Victoria Island Branch", parentName: "Mr. Kofi Osei", parentPhone: "0801-500-1001", parentEmail: "kofi.osei@gmail.com", previousSchool: "Sunrise Academy", applicationDate: "2025-01-15", status: "approved", interviewDate: "2025-01-22", remarks: "Excellent academic records" },
  { id: "adm-2", applicationNo: "HIS/ADM/2025/002", applicantName: "Musa Aliyu", dateOfBirth: "2012-07-08", gender: "Male", appliedFor: "JSS 1", section: "JSS", branchId: "br-4", branchName: "Abuja Branch", parentName: "Alhaji Aliyu Musa", parentPhone: "0802-500-2002", parentEmail: "aliyu.musa@business.com", previousSchool: "Capital Academy", applicationDate: "2025-01-18", status: "pending", interviewDate: "2025-02-05", remarks: "" },
  { id: "adm-3", applicationNo: "HIS/ADM/2025/003", applicantName: "Adunola Fashola", dateOfBirth: "2008-11-20", gender: "Female", appliedFor: "SSS 1", section: "SSS", branchId: "br-1", branchName: "Victoria Island Branch", parentName: "Mrs. Tokunbo Fashola", parentPhone: "0803-500-3003", parentEmail: "t.fashola@lawyer.ng", previousSchool: "Greenfield International", applicationDate: "2025-01-20", status: "interview", interviewDate: "2025-01-28", remarks: "Strong performance in previous school" },
  { id: "adm-4", applicationNo: "HIS/ADM/2025/004", applicantName: "Emeka Kalu", dateOfBirth: "2015-04-02", gender: "Male", appliedFor: "Nursery 2", section: "Nursery", branchId: "br-2", branchName: "Lekki Branch", parentName: "Mr. Uchenna Kalu", parentPhone: "0804-500-4004", parentEmail: "u.kalu@oil.ng", previousSchool: "Happy Kids Nursery", applicationDate: "2025-01-25", status: "approved", interviewDate: "2025-02-01", remarks: "Well-behaved child" },
  { id: "adm-5", applicationNo: "HIS/ADM/2025/005", applicantName: "Hafsat Sani", dateOfBirth: "2009-09-14", gender: "Female", appliedFor: "JSS 3", section: "JSS", branchId: "br-4", branchName: "Abuja Branch", parentName: "Mallam Sani Ibrahim", parentPhone: "0805-500-5005", parentEmail: "s.ibrahim@gov.ng", previousSchool: "Islamic Science School", applicationDate: "2025-02-01", status: "rejected", interviewDate: "2025-02-08", remarks: "Does not meet admission criteria for the class" },
  { id: "adm-6", applicationNo: "HIS/ADM/2025/006", applicantName: "Toluwani Adegoke", dateOfBirth: "2013-06-18", gender: "Male", appliedFor: "Primary 4", section: "Primary", branchId: "br-3", branchName: "Ikeja Branch", parentName: "Dr. Kehinde Adegoke", parentPhone: "0806-500-6006", parentEmail: "k.adegoke@doctor.ng", previousSchool: "Premier Academy", applicationDate: "2025-02-05", status: "pending", interviewDate: "", remarks: "" },
];

export const subjects = [
  { id: "sub-1", name: "English Language", code: "ENG", section: "SSS", classes: ["SSS 1", "SSS 2", "SSS 3"], teacherId: "st-2", teacherName: "Mrs. Blessing Okoro", description: "Core English language skills - WAEC/NECO aligned", isCore: true },
  { id: "sub-2", name: "Mathematics", code: "MTH", section: "SSS", classes: ["SSS 1", "SSS 2", "SSS 3"], teacherId: "st-1", teacherName: "Mr. Ifeanyi Okonkwo", description: "Core mathematics - WAEC/NECO aligned", isCore: true },
  { id: "sub-3", name: "Physics", code: "PHY", section: "SSS", classes: ["SSS 1", "SSS 2", "SSS 3"], teacherId: "st-1", teacherName: "Mr. Ifeanyi Okonkwo", description: "Physics - WAEC/NECO Science track", isCore: false },
  { id: "sub-4", name: "Chemistry", code: "CHM", section: "SSS", classes: ["SSS 1", "SSS 2", "SSS 3"], teacherId: "st-4", teacherName: "Mrs. Amina Yusuf", description: "Chemistry - WAEC/NECO Science track", isCore: false },
  { id: "sub-5", name: "Biology", code: "BIO", section: "SSS", classes: ["SSS 1", "SSS 2", "SSS 3"], teacherId: "st-4", teacherName: "Mrs. Amina Yusuf", description: "Biology - WAEC/NECO Science track", isCore: false },
  { id: "sub-6", name: "Economics", code: "ECO", section: "SSS", classes: ["SSS 1", "SSS 2", "SSS 3"], teacherId: "st-3", teacherName: "Mr. Emeka Chukwu", description: "Economics - WAEC/NECO", isCore: false },
  { id: "sub-7", name: "Government", code: "GOV", section: "SSS", classes: ["SSS 1", "SSS 2", "SSS 3"], teacherId: "st-12", teacherName: "Mrs. Yetunde Babatunde", description: "Government/Civics - WAEC/NECO", isCore: false },
  { id: "sub-8", name: "Literature in English", code: "LIT", section: "SSS", classes: ["SSS 2", "SSS 3"], teacherId: "st-2", teacherName: "Mrs. Blessing Okoro", description: "Literature - WAEC/NECO", isCore: false },
  { id: "sub-9", name: "Basic Science", code: "BSC", section: "JSS", classes: ["JSS 1", "JSS 2", "JSS 3"], teacherId: "st-9", teacherName: "Mr. Segun Adewale", description: "Integrated Science for Junior Secondary", isCore: true },
  { id: "sub-10", name: "Basic Technology", code: "BTH", section: "JSS", classes: ["JSS 1", "JSS 2", "JSS 3"], teacherId: "st-15", teacherName: "Mr. Emeka Obiora", description: "Technology Education for Junior Secondary", isCore: true },
  { id: "sub-11", name: "English Language", code: "ENG-J", section: "JSS", classes: ["JSS 1", "JSS 2", "JSS 3"], teacherId: "st-2", teacherName: "Mrs. Blessing Okoro", description: "English Language for Junior Secondary", isCore: true },
  { id: "sub-12", name: "Mathematics", code: "MTH-J", section: "JSS", classes: ["JSS 1", "JSS 2", "JSS 3"], teacherId: "st-1", teacherName: "Mr. Ifeanyi Okonkwo", description: "Mathematics for Junior Secondary", isCore: true },
  { id: "sub-13", name: "English Language", code: "ENG-P", section: "Primary", classes: ["Primary 1", "Primary 2", "Primary 3", "Primary 4", "Primary 5", "Primary 6"], teacherId: "st-7", teacherName: "Mr. John Akpan", description: "English Language for Primary", isCore: true },
  { id: "sub-14", name: "Mathematics", code: "MTH-P", section: "Primary", classes: ["Primary 1", "Primary 2", "Primary 3", "Primary 4", "Primary 5", "Primary 6"], teacherId: "st-8", teacherName: "Mrs. Ngozi Eze", description: "Mathematics for Primary", isCore: true },
  { id: "sub-15", name: "Civic Education", code: "CIV", section: "SSS", classes: ["SSS 1", "SSS 2", "SSS 3"], teacherId: "st-3", teacherName: "Mr. Emeka Chukwu", description: "Civic Education - WAEC core", isCore: true },
];

export const grades = [
  { id: "grd-1", studentId: "stu-1", studentName: "Adaeze Okonkwo", subjectId: "sub-1", subjectName: "English Language", classId: "cls-8", className: "SSS 1", term: "First Term", session: "2024/2025", caScore: 28, examScore: 62, totalScore: 90, grade: "A1", remark: "Excellent", position: 1 },
  { id: "grd-2", studentId: "stu-1", studentName: "Adaeze Okonkwo", subjectId: "sub-2", subjectName: "Mathematics", classId: "cls-8", className: "SSS 1", term: "First Term", session: "2024/2025", caScore: 25, examScore: 58, totalScore: 83, grade: "A1", remark: "Excellent", position: 2 },
  { id: "grd-3", studentId: "stu-1", studentName: "Adaeze Okonkwo", subjectId: "sub-3", subjectName: "Physics", classId: "cls-8", className: "SSS 1", term: "First Term", session: "2024/2025", caScore: 22, examScore: 51, totalScore: 73, grade: "B2", remark: "Very Good", position: 4 },
  { id: "grd-4", studentId: "stu-1", studentName: "Adaeze Okonkwo", subjectId: "sub-4", subjectName: "Chemistry", classId: "cls-8", className: "SSS 1", term: "First Term", session: "2024/2025", caScore: 26, examScore: 59, totalScore: 85, grade: "A1", remark: "Excellent", position: 1 },
  { id: "grd-5", studentId: "stu-2", studentName: "Emeka Nwosu", subjectId: "sub-1", subjectName: "English Language", classId: "cls-9", className: "SSS 2", term: "First Term", session: "2024/2025", caScore: 20, examScore: 45, totalScore: 65, grade: "B3", remark: "Good", position: 10 },
  { id: "grd-6", studentId: "stu-2", studentName: "Emeka Nwosu", subjectId: "sub-2", subjectName: "Mathematics", classId: "cls-9", className: "SSS 2", term: "First Term", session: "2024/2025", caScore: 27, examScore: 60, totalScore: 87, grade: "A1", remark: "Excellent", position: 3 },
];

export const fees = [
  { id: "fee-1", studentId: "stu-1", studentName: "Adaeze Okonkwo", className: "SSS 1", branchName: "Victoria Island Branch", feeType: "School Fees", amount: 120000, amountPaid: 120000, balance: 0, term: "First Term", session: "2024/2025", dueDate: "2025-01-15", paymentDate: "2025-01-10", paymentMethod: "Bank Transfer", receiptNo: "RCP-001", status: "paid" },
  { id: "fee-2", studentId: "stu-1", studentName: "Adaeze Okonkwo", className: "SSS 1", branchName: "Victoria Island Branch", feeType: "Development Levy", amount: 25000, amountPaid: 25000, balance: 0, term: "First Term", session: "2024/2025", dueDate: "2025-01-15", paymentDate: "2025-01-10", paymentMethod: "Bank Transfer", receiptNo: "RCP-002", status: "paid" },
  { id: "fee-3", studentId: "stu-2", studentName: "Emeka Nwosu", className: "SSS 2", branchName: "Victoria Island Branch", feeType: "School Fees", amount: 120000, amountPaid: 60000, balance: 60000, term: "First Term", session: "2024/2025", dueDate: "2025-01-15", paymentDate: "2025-01-20", paymentMethod: "Cash", receiptNo: "RCP-003", status: "partial" },
  { id: "fee-4", studentId: "stu-3", studentName: "Fatima Abdullahi", className: "SSS 1", branchName: "Abuja Branch", feeType: "School Fees", amount: 95000, amountPaid: 95000, balance: 0, term: "First Term", session: "2024/2025", dueDate: "2025-01-15", paymentDate: "2025-01-08", paymentMethod: "Online Transfer", receiptNo: "RCP-004", status: "paid" },
  { id: "fee-5", studentId: "stu-4", studentName: "Chidinma Eze", className: "JSS 2", branchName: "Lekki Branch", feeType: "School Fees", amount: 85000, amountPaid: 0, balance: 85000, term: "First Term", session: "2024/2025", dueDate: "2025-01-15", paymentDate: "", paymentMethod: "", receiptNo: "", status: "unpaid" },
  { id: "fee-6", studentId: "stu-5", studentName: "Babajide Adeyemi", className: "SSS 1", branchName: "Ikeja Branch", feeType: "School Fees", amount: 100000, amountPaid: 0, balance: 100000, term: "First Term", session: "2024/2025", dueDate: "2024-10-15", paymentDate: "", paymentMethod: "", receiptNo: "", status: "overdue" },
  { id: "fee-7", studentId: "stu-6", studentName: "Zainab Ibrahim", className: "JSS 1", branchName: "Abuja Branch", feeType: "School Fees", amount: 80000, amountPaid: 80000, balance: 0, term: "First Term", session: "2024/2025", dueDate: "2025-01-15", paymentDate: "2025-01-05", paymentMethod: "Bank Transfer", receiptNo: "RCP-007", status: "paid" },
  { id: "fee-8", studentId: "stu-7", studentName: "Tunde Fashola", className: "SSS 3", branchName: "Victoria Island Branch", feeType: "School Fees", amount: 120000, amountPaid: 120000, balance: 0, term: "First Term", session: "2024/2025", dueDate: "2025-01-15", paymentDate: "2025-01-03", paymentMethod: "Online Transfer", receiptNo: "RCP-008", status: "paid" },
];

export const announcements = [
  { id: "ann-1", title: "First Term Examination Schedule Released", content: "The First Term 2024/2025 examination timetable has been released. All students are expected to prepare adequately. Parents should ensure their wards are in school on time daily during the examination period. The examinations will begin on 10th March 2025.", audience: "All", branchId: "", branchName: "All Branches", postedBy: "Principal", postedDate: "2025-02-20", expiryDate: "2025-03-15", priority: "high", isActive: true },
  { id: "ann-2", title: "Fee Payment Reminder - First Term 2024/2025", content: "This is a reminder that school fees for the First Term 2024/2025 academic session are due. Parents who have not completed payment are urged to do so immediately to avoid disruption of their child's education.", audience: "Parents", branchId: "", branchName: "All Branches", postedBy: "Bursar", postedDate: "2025-01-25", expiryDate: "2025-02-28", priority: "high", isActive: true },
  { id: "ann-3", title: "Inter-House Sports Competition 2025", content: "The Annual Inter-House Sports Competition is scheduled for Saturday, 15th February 2025 at the school sports complex. All students are encouraged to participate. Parents and guardians are warmly invited to attend and support their wards.", audience: "All", branchId: "br-1", branchName: "Victoria Island Branch", postedBy: "Sports Master", postedDate: "2025-01-30", expiryDate: "2025-02-16", priority: "medium", isActive: true },
  { id: "ann-4", title: "Staff Professional Development Training", content: "All teaching staff are required to attend the Professional Development Training scheduled for Saturday 8th February 2025. The training will focus on modern teaching methodologies and technology integration in the classroom.", audience: "Staff", branchId: "", branchName: "All Branches", postedBy: "VP Academics", postedDate: "2025-01-28", expiryDate: "2025-02-09", priority: "medium", isActive: true },
  { id: "ann-5", title: "Library New Arrivals - February 2025", content: "The school library has received a new batch of books including updated WAEC and NECO preparatory materials, reference books for all subjects, and recreational reading materials. Students are encouraged to visit the library regularly.", audience: "Students", branchId: "", branchName: "All Branches", postedBy: "Librarian", postedDate: "2025-02-03", expiryDate: "2025-03-31", priority: "low", isActive: true },
  { id: "ann-6", title: "Parent-Teacher Meeting - March 2025", content: "The Parent-Teacher Meeting for the first term 2024/2025 academic session is scheduled for Saturday, 1st March 2025, from 9:00 AM to 1:00 PM. All parents are strongly encouraged to attend to discuss their children's academic progress.", audience: "Parents", branchId: "", branchName: "All Branches", postedBy: "Principal", postedDate: "2025-02-15", expiryDate: "2025-03-02", priority: "medium", isActive: true },
];

export const books = [
  { id: "bk-1", title: "New Oxford Secondary English Course 1", author: "Ayo Banjo", isbn: "978-0-19-577012-5", category: "English", publisher: "OUP Nigeria", publishedYear: 2019, copies: 45, availableCopies: 32, shelfLocation: "A-1", status: "available" },
  { id: "bk-2", title: "New General Mathematics SSS 1", author: "M.F. Macrae", isbn: "978-0-58-230820-5", category: "Mathematics", publisher: "Longman Nigeria", publishedYear: 2020, copies: 50, availableCopies: 38, shelfLocation: "B-2", status: "available" },
  { id: "bk-3", title: "Physics for Senior Secondary Schools", author: "Abbott", isbn: "978-0-19-568201-3", category: "Physics", publisher: "OUP Nigeria", publishedYear: 2018, copies: 35, availableCopies: 0, shelfLocation: "C-1", status: "unavailable" },
  { id: "bk-4", title: "Organic Chemistry for SSS", author: "Osei-Yaw Acheampong", isbn: "978-9-96-430012-8", category: "Chemistry", publisher: "Medpharm", publishedYear: 2021, copies: 40, availableCopies: 25, shelfLocation: "C-3", status: "available" },
  { id: "bk-5", title: "Modern Biology for SSS", author: "S.T. Ramalingam", isbn: "978-0-19-577201-3", category: "Biology", publisher: "African Publishers", publishedYear: 2019, copies: 42, availableCopies: 18, shelfLocation: "D-1", status: "available" },
  { id: "bk-6", title: "Government for SSS", author: "A. Simbine", isbn: "978-9-78-050043-1", category: "Government", publisher: "Learn Africa", publishedYear: 2020, copies: 30, availableCopies: 22, shelfLocation: "E-2", status: "available" },
  { id: "bk-7", title: "WAEC Past Questions & Answers 2020-2024", author: "WAEC Nigeria", isbn: "978-9-78-123456-7", category: "Reference", publisher: "WAEC Press", publishedYear: 2024, copies: 20, availableCopies: 5, shelfLocation: "F-1", status: "available" },
  { id: "bk-8", title: "Things Fall Apart", author: "Chinua Achebe", isbn: "978-0-39-547063-2", category: "Literature", publisher: "Anchor Books", publishedYear: 1994, copies: 25, availableCopies: 20, shelfLocation: "G-1", status: "available" },
];

export const borrowings = [
  { id: "brw-1", bookId: "bk-1", bookTitle: "New Oxford Secondary English Course 1", borrowerId: "stu-1", borrowerName: "Adaeze Okonkwo", borrowerType: "student", borrowDate: "2025-02-01", dueDate: "2025-02-15", returnDate: "", status: "borrowed", fine: 0 },
  { id: "brw-2", bookId: "bk-3", bookTitle: "Physics for Senior Secondary Schools", borrowerId: "stu-2", borrowerName: "Emeka Nwosu", borrowerType: "student", borrowDate: "2025-01-20", dueDate: "2025-02-03", returnDate: "", status: "overdue", fine: 500 },
  { id: "brw-3", bookId: "bk-7", bookTitle: "WAEC Past Questions & Answers 2020-2024", borrowerId: "stu-7", borrowerName: "Tunde Fashola", borrowerType: "student", borrowDate: "2025-02-05", dueDate: "2025-02-19", returnDate: "", status: "borrowed", fine: 0 },
  { id: "brw-4", bookId: "bk-8", bookTitle: "Things Fall Apart", borrowerId: "st-2", borrowerName: "Mrs. Blessing Okoro", borrowerType: "staff", borrowDate: "2025-01-15", dueDate: "2025-02-15", returnDate: "2025-02-10", status: "returned", fine: 0 },
  { id: "brw-5", bookId: "bk-2", bookTitle: "New General Mathematics SSS 1", borrowerId: "stu-5", borrowerName: "Babajide Adeyemi", borrowerType: "student", borrowDate: "2025-02-10", dueDate: "2025-02-24", returnDate: "", status: "borrowed", fine: 0 },
];

export const hostelRooms = [
  { id: "hr-1", roomNumber: "101", block: "A Block (Boys)", type: "4-Bed Dormitory", capacity: 4, occupiedBeds: 4, branchId: "br-1", branchName: "Victoria Island Branch", amenities: ["Ceiling Fan", "Lockers", "Study Table"], status: "full" },
  { id: "hr-2", roomNumber: "102", block: "A Block (Boys)", type: "4-Bed Dormitory", capacity: 4, occupiedBeds: 2, branchId: "br-1", branchName: "Victoria Island Branch", amenities: ["Ceiling Fan", "Lockers", "Study Table"], status: "available" },
  { id: "hr-3", roomNumber: "201", block: "B Block (Girls)", type: "4-Bed Dormitory", capacity: 4, occupiedBeds: 4, branchId: "br-1", branchName: "Victoria Island Branch", amenities: ["Ceiling Fan", "Lockers", "Study Table", "Wardrobe"], status: "full" },
  { id: "hr-4", roomNumber: "202", block: "B Block (Girls)", type: "4-Bed Dormitory", capacity: 4, occupiedBeds: 3, branchId: "br-1", branchName: "Victoria Island Branch", amenities: ["Ceiling Fan", "Lockers", "Study Table", "Wardrobe"], status: "available" },
  { id: "hr-5", roomNumber: "301", block: "C Block (Prefects)", type: "2-Bed Room", capacity: 2, occupiedBeds: 2, branchId: "br-1", branchName: "Victoria Island Branch", amenities: ["AC", "Lockers", "Study Table", "Wardrobe", "Private Bathroom"], status: "full" },
  { id: "hr-6", roomNumber: "101", block: "A Block (Boys)", type: "4-Bed Dormitory", capacity: 4, occupiedBeds: 1, branchId: "br-4", branchName: "Abuja Branch", amenities: ["Ceiling Fan", "Lockers", "Study Table"], status: "available" },
];

export const transportRoutes = [
  { id: "tr-1", name: "Victoria Island - Lekki Route", code: "VIL-01", startPoint: "Heritage School, VI", endPoint: "Lekki Phase 2", stops: ["Lekki Phase 1", "Chevron", "Ajah", "Lekki Phase 2"], busId: "bus-1", driverName: "Mr. Chukwudi Eze", driverPhone: "0801-TRN-0001", morningTime: "06:30 AM", afternoonTime: "03:00 PM", studentCount: 38, status: "active" },
  { id: "tr-2", name: "Victoria Island - Ikoyi Route", code: "VII-02", startPoint: "Heritage School, VI", endPoint: "Old Ikoyi", stops: ["Oniru", "Awolowo Road", "Kingsway Road", "Old Ikoyi"], busId: "bus-2", driverName: "Mr. Taiwo Afolabi", driverPhone: "0802-TRN-0002", morningTime: "06:45 AM", afternoonTime: "03:15 PM", studentCount: 25, status: "active" },
  { id: "tr-3", name: "VI - Surulere Route", code: "VIS-03", startPoint: "Heritage School, VI", endPoint: "Surulere", stops: ["Lagos Island", "Carter Bridge", "Costain", "Surulere"], busId: "bus-3", driverName: "Mr. Kazeem Balogun", driverPhone: "0803-TRN-0003", morningTime: "06:15 AM", afternoonTime: "02:45 PM", studentCount: 42, status: "active" },
  { id: "tr-4", name: "Abuja - Wuse Route", code: "ABW-01", startPoint: "Heritage School, Abuja", endPoint: "Wuse II", stops: ["Garki", "Wuse I", "Wuse II"], busId: "bus-4", driverName: "Mr. Idris Mohammed", driverPhone: "0804-TRN-0004", morningTime: "06:30 AM", afternoonTime: "03:00 PM", studentCount: 28, status: "active" },
];

export const buses = [
  { id: "bus-1", plateNumber: "LND 234 XA", model: "Toyota Coaster 2022", capacity: 45, driverName: "Mr. Chukwudi Eze", driverPhone: "0801-TRN-0001", routeId: "tr-1", routeName: "VI - Lekki Route", lastServiced: "2025-01-15", status: "active" },
  { id: "bus-2", plateNumber: "LND 456 XB", model: "Toyota Coaster 2021", capacity: 30, driverName: "Mr. Taiwo Afolabi", driverPhone: "0802-TRN-0002", routeId: "tr-2", routeName: "VI - Ikoyi Route", lastServiced: "2025-01-20", status: "active" },
  { id: "bus-3", plateNumber: "LND 789 XC", model: "Mercedes Sprinter 2023", capacity: 50, driverName: "Mr. Kazeem Balogun", driverPhone: "0803-TRN-0003", routeId: "tr-3", routeName: "VI - Surulere Route", lastServiced: "2025-02-01", status: "active" },
  { id: "bus-4", plateNumber: "ABJ 123 YA", model: "Toyota Coaster 2022", capacity: 35, driverName: "Mr. Idris Mohammed", driverPhone: "0804-TRN-0004", routeId: "tr-4", routeName: "Abuja - Wuse Route", lastServiced: "2025-01-10", status: "maintenance" },
];

export const healthRecords = [
  { id: "hlth-1", studentId: "stu-1", studentName: "Adaeze Okonkwo", visitDate: "2025-02-10", complaint: "Headache and slight fever", diagnosis: "Mild fever (temperature 38.2°C)", treatment: "Paracetamol 500mg administered, rest advised", medication: "Paracetamol 500mg", followUpDate: "2025-02-12", attendingNurse: "Sister Josephine Alabi", status: "recovered", bloodGroup: "O+", allergies: "None", height: 162, weight: 52 },
  { id: "hlth-2", studentId: "stu-5", studentName: "Babajide Adeyemi", visitDate: "2025-02-05", complaint: "Stomach pain", diagnosis: "Gastritis", treatment: "Antacid administered, dietary advice given", medication: "Maalox suspension", followUpDate: "2025-02-08", attendingNurse: "Sister Josephine Alabi", status: "recovered", bloodGroup: "O-", allergies: "Penicillin", height: 175, weight: 68 },
  { id: "hlth-3", studentId: "stu-7", studentName: "Tunde Fashola", visitDate: "2025-01-28", complaint: "Eye strain, difficulty reading board", diagnosis: "Eye strain - referred to ophthalmologist", treatment: "Advised to see eye doctor, seat moved to front row", medication: "Eye drops (Visine)", followUpDate: "2025-02-15", attendingNurse: "Sister Josephine Alabi", status: "referred", bloodGroup: "B-", allergies: "None", height: 178, weight: 72 },
  { id: "hlth-4", studentId: "stu-3", studentName: "Fatima Abdullahi", visitDate: "2025-02-15", complaint: "Cough and cold", diagnosis: "Upper respiratory tract infection", treatment: "Expectorant syrup prescribed, rest and warm fluids", medication: "Linctus Codeine 5ml", followUpDate: "2025-02-20", attendingNurse: "Nurse Amaka", status: "recovering", bloodGroup: "B+", allergies: "None", height: 158, weight: 48 },
];

export const exams = [
  { id: "ex-1", name: "First Term Mathematics Examination", type: "Terminal", subjectId: "sub-2", subjectName: "Mathematics", classId: "cls-8", className: "SSS 1", section: "SSS", term: "First Term", session: "2024/2025", date: "2025-03-10", startTime: "09:00", endTime: "11:00", venue: "Examination Hall A", totalMarks: 100, passMark: 50, status: "upcoming", isCbt: false },
  { id: "ex-2", name: "First Term English Language Examination", type: "Terminal", subjectId: "sub-1", subjectName: "English Language", classId: "cls-8", className: "SSS 1", section: "SSS", term: "First Term", session: "2024/2025", date: "2025-03-11", startTime: "09:00", endTime: "11:30", venue: "Examination Hall A", totalMarks: 100, passMark: 50, status: "upcoming", isCbt: false },
  { id: "ex-3", name: "Computer Studies CBT Assessment", type: "CBT", subjectId: "sub-15", subjectName: "Computer Studies", classId: "cls-5", className: "JSS 1", section: "JSS", term: "First Term", session: "2024/2025", date: "2025-02-20", startTime: "10:00", endTime: "11:00", venue: "Computer Lab", totalMarks: 50, passMark: 25, status: "completed", isCbt: true },
  { id: "ex-4", name: "Mid-Term Mathematics Assessment", type: "Mid-Term", subjectId: "sub-12", subjectName: "Mathematics", classId: "cls-5", className: "JSS 1", section: "JSS", term: "First Term", session: "2024/2025", date: "2025-02-05", startTime: "09:00", endTime: "10:30", venue: "JSS Block", totalMarks: 40, passMark: 20, status: "completed", isCbt: false },
  { id: "ex-5", name: "SSS 3 Mock WAEC - Physics", type: "Mock", subjectId: "sub-3", subjectName: "Physics", classId: "cls-10", className: "SSS 3", section: "SSS", term: "First Term", session: "2024/2025", date: "2025-02-28", startTime: "09:00", endTime: "12:00", venue: "Examination Hall B", totalMarks: 100, passMark: 50, status: "upcoming", isCbt: false },
  { id: "ex-6", name: "First Term Physics Examination", type: "Terminal", subjectId: "sub-3", subjectName: "Physics", classId: "cls-9", className: "SSS 2", section: "SSS", term: "First Term", session: "2024/2025", date: "2025-03-12", startTime: "09:00", endTime: "11:00", venue: "Examination Hall A", totalMarks: 100, passMark: 50, status: "upcoming", isCbt: false },
];

export const lmsCourses = [
  { id: "lms-1", title: "SSS 1 Mathematics - Algebra & Calculus", description: "Comprehensive coverage of SSS 1 Mathematics curriculum including Algebra, Trigonometry and Introduction to Calculus", subjectId: "sub-2", subjectName: "Mathematics", classId: "cls-8", className: "SSS 1", teacherId: "st-1", teacherName: "Mr. Ifeanyi Okonkwo", term: "First Term", session: "2024/2025", modules: 12, completedModules: 8, enrolledStudents: 45, status: "active", thumbnail: "" },
  { id: "lms-2", title: "SSS 1 English Language - Grammar & Comprehension", description: "English Language skills development including Grammar, Essay writing, Comprehension and Speech work", subjectId: "sub-1", subjectName: "English Language", classId: "cls-8", className: "SSS 1", teacherId: "st-2", teacherName: "Mrs. Blessing Okoro", term: "First Term", session: "2024/2025", modules: 10, completedModules: 7, enrolledStudents: 45, status: "active", thumbnail: "" },
  { id: "lms-3", title: "JSS 1 Basic Science - Matter & Energy", description: "Introduction to Basic Science concepts including States of Matter, Energy forms and Simple machines", subjectId: "sub-9", subjectName: "Basic Science", classId: "cls-5", className: "JSS 1", teacherId: "st-9", teacherName: "Mr. Segun Adewale", term: "First Term", session: "2024/2025", modules: 8, completedModules: 5, enrolledStudents: 42, status: "active", thumbnail: "" },
  { id: "lms-4", title: "SSS 2 Chemistry - Organic Chemistry", description: "Detailed study of Organic Chemistry including Hydrocarbons, Functional Groups and Reactions", subjectId: "sub-4", subjectName: "Chemistry", classId: "cls-9", className: "SSS 2", teacherId: "st-4", teacherName: "Mrs. Amina Yusuf", term: "First Term", session: "2024/2025", modules: 9, completedModules: 9, enrolledStudents: 43, status: "completed", thumbnail: "" },
];

export const timetable = [
  { id: "tt-1", classId: "cls-8", className: "SSS 1", subjectId: "sub-2", subjectName: "Mathematics", teacherId: "st-1", teacherName: "Mr. Ifeanyi Okonkwo", day: "Monday", startTime: "08:00", endTime: "09:00", room: "Room S1A" },
  { id: "tt-2", classId: "cls-8", className: "SSS 1", subjectId: "sub-1", subjectName: "English Language", teacherId: "st-2", teacherName: "Mrs. Blessing Okoro", day: "Monday", startTime: "09:00", endTime: "10:00", room: "Room S1A" },
  { id: "tt-3", classId: "cls-8", className: "SSS 1", subjectId: "sub-3", subjectName: "Physics", teacherId: "st-1", teacherName: "Mr. Ifeanyi Okonkwo", day: "Monday", startTime: "10:30", endTime: "11:30", room: "Physics Lab" },
  { id: "tt-4", classId: "cls-8", className: "SSS 1", subjectId: "sub-4", subjectName: "Chemistry", teacherId: "st-4", teacherName: "Mrs. Amina Yusuf", day: "Tuesday", startTime: "08:00", endTime: "09:00", room: "Chemistry Lab" },
  { id: "tt-5", classId: "cls-8", className: "SSS 1", subjectId: "sub-2", subjectName: "Mathematics", teacherId: "st-1", teacherName: "Mr. Ifeanyi Okonkwo", day: "Tuesday", startTime: "09:00", endTime: "10:00", room: "Room S1A" },
  { id: "tt-6", classId: "cls-8", className: "SSS 1", subjectId: "sub-6", subjectName: "Economics", teacherId: "st-3", teacherName: "Mr. Emeka Chukwu", day: "Tuesday", startTime: "10:30", endTime: "11:30", room: "Room S1A" },
  { id: "tt-7", classId: "cls-8", className: "SSS 1", subjectId: "sub-5", subjectName: "Biology", teacherId: "st-4", teacherName: "Mrs. Amina Yusuf", day: "Wednesday", startTime: "08:00", endTime: "09:00", room: "Biology Lab" },
  { id: "tt-8", classId: "cls-8", className: "SSS 1", subjectId: "sub-1", subjectName: "English Language", teacherId: "st-2", teacherName: "Mrs. Blessing Okoro", day: "Wednesday", startTime: "09:00", endTime: "10:00", room: "Room S1A" },
  { id: "tt-9", classId: "cls-8", className: "SSS 1", subjectId: "sub-7", subjectName: "Government", teacherId: "st-12", teacherName: "Mrs. Yetunde Babatunde", day: "Thursday", startTime: "08:00", endTime: "09:00", room: "Room S1A" },
  { id: "tt-10", classId: "cls-8", className: "SSS 1", subjectId: "sub-3", subjectName: "Physics", teacherId: "st-1", teacherName: "Mr. Ifeanyi Okonkwo", day: "Thursday", startTime: "09:00", endTime: "10:00", room: "Physics Lab" },
  { id: "tt-11", classId: "cls-8", className: "SSS 1", subjectId: "sub-4", subjectName: "Chemistry", teacherId: "st-4", teacherName: "Mrs. Amina Yusuf", day: "Friday", startTime: "08:00", endTime: "09:00", room: "Chemistry Lab" },
  { id: "tt-12", classId: "cls-8", className: "SSS 1", subjectId: "sub-6", subjectName: "Economics", teacherId: "st-3", teacherName: "Mr. Emeka Chukwu", day: "Friday", startTime: "09:00", endTime: "10:00", room: "Room S1A" },
];

export const attendance = [
  { id: "att-1", studentId: "stu-1", studentName: "Adaeze Okonkwo", classId: "cls-8", className: "SSS 1", date: "2025-02-24", status: "present", remark: "", markedBy: "Mr. Ifeanyi Okonkwo" },
  { id: "att-2", studentId: "stu-2", studentName: "Emeka Nwosu", classId: "cls-9", className: "SSS 2", date: "2025-02-24", status: "present", remark: "", markedBy: "Dr. Chidi Okafor" },
  { id: "att-3", studentId: "stu-5", studentName: "Babajide Adeyemi", classId: "cls-8", className: "SSS 1", date: "2025-02-24", status: "absent", remark: "Sick leave", markedBy: "Mr. Ifeanyi Okonkwo" },
  { id: "att-4", studentId: "stu-7", studentName: "Tunde Fashola", classId: "cls-10", className: "SSS 3", date: "2025-02-24", status: "present", remark: "", markedBy: "Mrs. Yetunde Babatunde" },
  { id: "att-5", studentId: "stu-10", studentName: "Ifeoma Obi", classId: "cls-6", className: "JSS 2", date: "2025-02-24", status: "late", remark: "Arrived 15 minutes late", markedBy: "Mrs. Amaka Obi" },
];

export const staffAttendance = [
  { id: "sa-1", staffId: "st-1", staffName: "Mr. Ifeanyi Okonkwo", date: "2025-02-24", checkIn: "07:45", checkOut: "16:00", status: "present", remark: "" },
  { id: "sa-2", staffId: "st-2", staffName: "Mrs. Blessing Okoro", date: "2025-02-24", checkIn: "07:50", checkOut: "16:10", status: "present", remark: "" },
  { id: "sa-3", staffId: "st-3", staffName: "Mr. Emeka Chukwu", date: "2025-02-24", checkIn: "08:15", checkOut: "16:00", status: "late", remark: "Traffic" },
  { id: "sa-4", staffId: "st-4", staffName: "Mrs. Amina Yusuf", date: "2025-02-24", checkIn: "", checkOut: "", status: "absent", remark: "On approved leave" },
  { id: "sa-5", staffId: "st-5", staffName: "Mrs. Grace Osei", date: "2025-02-24", checkIn: "07:30", checkOut: "15:45", status: "present", remark: "" },
];

export const messages = [
  { id: "msg-1", senderId: "st-2", senderName: "Mrs. Blessing Okoro", senderRole: "Teacher", recipientId: "p-1", recipientName: "Mr. Chukwuemeka Okonkwo", recipientRole: "Parent", subject: "Re: Adaeze's Performance in English", content: "Dear Mr. Okonkwo, I am pleased to inform you that Adaeze has been performing exceptionally well in English Language. Her essays are insightful and her comprehension skills have greatly improved. Keep encouraging her at home. Regards, Mrs. Okoro", timestamp: "2025-02-20T10:30:00", isRead: true, type: "inbox" },
  { id: "msg-2", senderId: "st-1", senderName: "Mr. Ifeanyi Okonkwo", senderRole: "Teacher", recipientId: "adm-1", recipientName: "School Admin", recipientRole: "Admin", subject: "Request for Additional Teaching Materials", content: "Dear Admin, I wish to request additional mathematics textbooks for SSS 1 students. Currently we have insufficient copies which is affecting the learning experience. Please advise on procurement. Thank you.", timestamp: "2025-02-22T08:15:00", isRead: false, type: "inbox" },
  { id: "msg-3", senderId: "adm-2", senderName: "Principal", senderRole: "Admin", recipientId: "all", recipientName: "All Staff", recipientRole: "Staff", subject: "Staff Meeting - Friday 28th February", content: "All staff are reminded about the mandatory staff meeting scheduled for Friday, 28th February 2025 at 2:00 PM in the Conference Room. Attendance is compulsory. Agenda: 1. Term examination preparations 2. Student welfare 3. AOB", timestamp: "2025-02-23T11:00:00", isRead: true, type: "inbox" },
];

export const roles = [
  { id: "role-1", name: "Super Admin", description: "Full system access across all branches", permissions: ["dashboard.view", "students.create", "students.edit", "students.delete", "staff.create", "staff.edit", "staff.delete", "fees.manage", "reports.view", "settings.manage", "roles.manage", "branches.manage"], userCount: 2, isSystem: true },
  { id: "role-2", name: "Branch Principal", description: "Full access within assigned branch", permissions: ["dashboard.view", "students.view", "students.create", "students.edit", "staff.view", "staff.create", "attendance.manage", "grades.view", "fees.view", "reports.view", "announcements.create"], userCount: 4, isSystem: true },
  { id: "role-3", name: "Teacher", description: "Manage classes, attendance and grades", permissions: ["dashboard.view", "students.view", "attendance.mark", "grades.enter", "timetable.view", "lms.manage", "messages.send"], userCount: 45, isSystem: true },
  { id: "role-4", name: "Bursar", description: "Fee collection and financial management", permissions: ["dashboard.view", "fees.view", "fees.manage", "reports.financial", "students.view"], userCount: 4, isSystem: false },
  { id: "role-5", name: "Parent", description: "View ward's academic information", permissions: ["dashboard.view", "students.view.own", "grades.view.own", "attendance.view.own", "fees.view.own", "announcements.view", "messages.send"], userCount: 1200, isSystem: true },
  { id: "role-6", name: "Student", description: "Access own academic portal", permissions: ["dashboard.view", "grades.view.own", "timetable.view", "attendance.view.own", "lms.access", "library.view", "announcements.view"], userCount: 2386, isSystem: true },
  { id: "role-7", name: "Librarian", description: "Manage library resources", permissions: ["library.manage", "borrowings.manage", "students.view"], userCount: 2, isSystem: false },
];

export const auditLogs = [
  { id: "log-1", userId: "st-6", userName: "Mrs. Funmilayo Adebisi", userRole: "Admin Officer", action: "CREATE", module: "Students", description: "Enrolled new student: Chioma Osei (HIS/2025/016)", ipAddress: "192.168.1.15", timestamp: "2025-02-24T09:15:32", status: "success" },
  { id: "log-2", userId: "st-10", userName: "Mrs. Hadiza Mohammed", userRole: "Bursar", action: "UPDATE", module: "Fees", description: "Recorded payment of ₦60,000 for Emeka Nwosu - School Fees First Term", ipAddress: "192.168.1.22", timestamp: "2025-02-24T10:30:45", status: "success" },
  { id: "log-3", userId: "st-1", userName: "Mr. Ifeanyi Okonkwo", userRole: "Teacher", action: "CREATE", module: "Grades", description: "Entered grades for SSS 1 Mathematics - First Term 2024/2025", ipAddress: "192.168.1.31", timestamp: "2025-02-23T14:22:18", status: "success" },
  { id: "log-4", userId: "admin-1", userName: "System Admin", userRole: "Super Admin", action: "DELETE", module: "Announcements", description: "Deleted expired announcement: Sports Day Notice (January)", ipAddress: "192.168.1.1", timestamp: "2025-02-23T08:05:00", status: "success" },
  { id: "log-5", userId: "unknown", userName: "Unknown User", userRole: "Unknown", action: "LOGIN", module: "Authentication", description: "Failed login attempt for user: admin@heritageinternational.edu.ng", ipAddress: "41.76.102.15", timestamp: "2025-02-22T23:15:42", status: "failed" },
  { id: "log-6", userId: "st-3", userName: "Mr. Emeka Chukwu", userRole: "Teacher", action: "UPDATE", module: "Attendance", description: "Marked attendance for JSS 1 - 24 present, 3 absent, 1 late", ipAddress: "192.168.1.40", timestamp: "2025-02-24T08:35:20", status: "success" },
];

export const dashboardStats = {
  totalStudents: 2386,
  totalStaff: 216,
  totalBranches: 4,
  totalClasses: 48,
  presentToday: 2142,
  absentToday: 244,
  feesCollectedThisTerm: 186420000,
  outstandingFees: 43580000,
  upcomingExams: 8,
  newAdmissions: 127,
  libraryBooks: 2840,
  activeAnnouncements: 6,
  attendanceRate: 89.8,
  feeCollectionRate: 81.0,
  enrollmentBySection: [
    { section: "Nursery", count: 312 },
    { section: "Primary", count: 784 },
    { section: "JSS", count: 698 },
    { section: "SSS", count: 592 },
  ],
  monthlyAttendance: [
    { month: "Sep", value: 91.2 },
    { month: "Oct", value: 88.5 },
    { month: "Nov", value: 90.3 },
    { month: "Dec", value: 85.1 },
    { month: "Jan", value: 89.8 },
    { month: "Feb", value: 87.4 },
  ],
  feeCollectionTrend: [
    { month: "Sep", value: 52000000 },
    { month: "Oct", value: 68000000 },
    { month: "Nov", value: 74000000 },
    { month: "Dec", value: 48000000 },
    { month: "Jan", value: 82000000 },
    { month: "Feb", value: 68000000 },
  ],
};

export const recentActivities = [
  { id: "act-1", type: "enrollment", description: "New student enrolled: Chioma Osei in Primary 2 (VI Branch)", user: "Mrs. Funmilayo Adebisi", timestamp: "2025-02-24T09:15:32", icon: "user-plus" },
  { id: "act-2", type: "payment", description: "Fee payment of ₦60,000 recorded for Emeka Nwosu", user: "Mrs. Hadiza Mohammed", timestamp: "2025-02-24T10:30:45", icon: "credit-card" },
  { id: "act-3", type: "grade", description: "Grades entered for SSS 1 Mathematics (45 students)", user: "Mr. Ifeanyi Okonkwo", timestamp: "2025-02-23T14:22:18", icon: "graduation-cap" },
  { id: "act-4", type: "announcement", description: "New announcement: Exam schedule published", user: "Principal", timestamp: "2025-02-23T11:00:00", icon: "megaphone" },
  { id: "act-5", type: "attendance", description: "Attendance marked for JSS 1 (28 present, 3 absent)", user: "Mr. Emeka Chukwu", timestamp: "2025-02-24T08:35:20", icon: "check-circle" },
  { id: "act-6", type: "library", description: "5 new books added to library collection", user: "Mr. Ibrahim Garba", timestamp: "2025-02-22T16:00:00", icon: "book-open" },
];
