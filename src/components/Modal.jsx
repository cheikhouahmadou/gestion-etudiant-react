import React from 'react';
import { X } from 'lucide-react';

function Modal({ isOpen, onClose, title, children }) {
    // Si le modal n'est pas ouvert, on n'affiche rien
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay sombre - cliquer dessus ferme le modal */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={onClose}
            />

            {/* Fenêtre du modal */}
            <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
                <div
                    className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* En-tête du modal */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            {title}
                        </h2>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {/* Contenu du modal */}
                    <div className="p-6">
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
}

export default Modal;