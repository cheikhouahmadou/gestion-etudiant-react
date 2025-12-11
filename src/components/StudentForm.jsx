import React, { useState, useEffect } from 'react';

function StudentForm({ student, onSave, onCancel }) {
    // État du formulaire avec tous les champs
    const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        dateNaissance: '',
        niveau: '',
        classe: ''
    });

    // État pour les erreurs de validation
    const [errors, setErrors] = useState({});

    // Remplir le formulaire si on modifie un étudiant existant
    useEffect(() => {
        if (student) {
            setFormData({
                nom: student.nom,
                prenom: student.prenom,
                email: student.email,
                telephone: student.telephone,
                dateNaissance: student.dateNaissance,
                niveau: student.niveau,
                classe: student.classe
            });
        }
    }, [student]);

    // Gérer les changements dans les champs
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
        // Effacer l'erreur du champ quand on commence à taper
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    // Valider le formulaire
    const validateForm = () => {
        const newErrors = {};

        if (!formData.nom.trim()) {
            newErrors.nom = 'Le nom est obligatoire';
        }
        if (!formData.prenom.trim()) {
            newErrors.prenom = 'Le prénom est obligatoire';
        }
        if (!formData.email.trim()) {
            newErrors.email = 'L\'email est obligatoire';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email invalide';
        }
        if (!formData.telephone.trim()) {
            newErrors.telephone = 'Le téléphone est obligatoire';
        }
        if (!formData.dateNaissance) {
            newErrors.dateNaissance = 'La date de naissance est obligatoire';
        }
        if (!formData.niveau) {
            newErrors.niveau = 'Le niveau est obligatoire';
        }
        if (!formData.classe.trim()) {
            newErrors.classe = 'La classe est obligatoire';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Soumettre le formulaire
    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            onSave(formData);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nom et Prénom sur la même ligne */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Nom */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nom <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="nom"
                        value={formData.nom}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            errors.nom ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Entrez le nom"
                    />
                    {errors.nom && (
                        <p className="text-red-500 text-sm mt-1">{errors.nom}</p>
                    )}
                </div>

                {/* Prénom */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Prénom <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="prenom"
                        value={formData.prenom}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            errors.prenom ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Entrez le prénom"
                    />
                    {errors.prenom && (
                        <p className="text-red-500 text-sm mt-1">{errors.prenom}</p>
                    )}
                </div>
            </div>

            {/* Email */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email <span className="text-red-500">*</span>
                </label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="exemple@email.com"
                />
                {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
            </div>

            {/* Téléphone et Date de naissance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Téléphone */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Téléphone <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="tel"
                        name="telephone"
                        value={formData.telephone}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            errors.telephone ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="77 123 45 67"
                    />
                    {errors.telephone && (
                        <p className="text-red-500 text-sm mt-1">{errors.telephone}</p>
                    )}
                </div>

                {/* Date de naissance */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Date de naissance <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="date"
                        name="dateNaissance"
                        value={formData.dateNaissance}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            errors.dateNaissance ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.dateNaissance && (
                        <p className="text-red-500 text-sm mt-1">{errors.dateNaissance}</p>
                    )}
                </div>
            </div>

            {/* Niveau et Classe */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Niveau */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Niveau <span className="text-red-500">*</span>
                    </label>
                    <select
                        name="niveau"
                        value={formData.niveau}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            errors.niveau ? 'border-red-500' : 'border-gray-300'
                        }`}
                    >
                        <option value="">Sélectionnez un niveau</option>
                        <option value="Licence 1">Licence 1</option>
                        <option value="Licence 2">Licence 2</option>
                        <option value="Licence 3">Licence 3</option>
                        <option value="Master 1">Master 1</option>
                        <option value="Master 2">Master 2</option>
                    </select>
                    {errors.niveau && (
                        <p className="text-red-500 text-sm mt-1">{errors.niveau}</p>
                    )}
                </div>

                {/* Classe */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Classe/Filière <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="classe"
                        value={formData.classe}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            errors.classe ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Ex: Informatique, Gestion..."
                    />
                    {errors.classe && (
                        <p className="text-red-500 text-sm mt-1">{errors.classe}</p>
                    )}
                </div>
            </div>

            {/* Boutons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                    Annuler
                </button>
                <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    Enregistrer
                </button>
            </div>
        </form>
    );
}

export default StudentForm;