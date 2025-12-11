import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import StudentList from './components/StudentList';
import Modal from './components/Modal';
import StudentForm from './components/StudentForm';

function App() {
    const [students, setStudents] = useState([
        {
            id: 1,
            nom: 'Diallo',
            prenom: 'Amadou',
            email: 'amadou.diallo@email.com',
            telephone: '77 123 45 67',
            dateNaissance: '2000-05-15',
            niveau: 'Licence 3',
            classe: 'Informatique'
        },
        {
            id: 2,
            nom: 'Ndiaye',
            prenom: 'Fatou',
            email: 'fatou.ndiaye@email.com',
            telephone: '76 987 65 43',
            dateNaissance: '2001-08-22',
            niveau: 'Master 1',
            classe: 'Gestion'
        },
        {
            id: 3,
            nom: 'Sow',
            prenom: 'Moussa',
            email: 'moussa.sow@email.com',
            telephone: '78 555 44 33',
            dateNaissance: '2002-03-10',
            niveau: 'Licence 3',
            classe: 'Mathématiques'
        }
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterLevel, setFilterLevel] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);

    const filteredStudents = students.filter(student => {
        const matchSearch =
            student.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.prenom.toLowerCase().includes(searchTerm.toLowerCase());

        const matchLevel = filterLevel === '' || student.niveau === filterLevel;

        return matchSearch && matchLevel;
    });

    const handleAddStudent = () => {
        setEditingStudent(null);
        setShowModal(true);
    };

    const handleEditStudent = (student) => {
        setEditingStudent(student);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingStudent(null);
    };

    // Fonction pour sauvegarder (ajouter ou modifier)
    const handleSaveStudent = (formData) => {
        if (editingStudent) {
            // Mode modification
            setStudents(students.map(student =>
                student.id === editingStudent.id
                    ? { ...formData, id: editingStudent.id }
                    : student
            ));
        } else {
            // Mode ajout
            const newStudent = {
                ...formData,
                id: Date.now() // Génère un ID unique basé sur le timestamp
            };
            setStudents([...students, newStudent]);
        }
        handleCloseModal();
    };

    const handleDeleteStudent = (id) => {
        setStudents(students.filter(student => student.id !== id));
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-blue-600 text-white p-6 shadow-lg">
                <h1 className="text-3xl font-bold text-center">
                    Gestion des Étudiants
                </h1>
            </header>

            <main className="container mx-auto p-6">
                <SearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    filterLevel={filterLevel}
                    setFilterLevel={setFilterLevel}
                    onAddStudent={handleAddStudent}
                />

                <div className="mb-4">
                    <h2 className="text-xl font-semibold text-gray-700">
                        Liste des étudiants ({filteredStudents.length})
                    </h2>
                </div>

                <StudentList
                    students={filteredStudents}
                    onEdit={handleEditStudent}
                    onDelete={handleDeleteStudent}
                />
            </main>

            <Modal
                isOpen={showModal}
                onClose={handleCloseModal}
                title={editingStudent ? 'Modifier un étudiant' : 'Ajouter un étudiant'}
            >
                <StudentForm
                    student={editingStudent}
                    onSave={handleSaveStudent}
                    onCancel={handleCloseModal}
                />
            </Modal>
        </div>
    );
}

export default App;