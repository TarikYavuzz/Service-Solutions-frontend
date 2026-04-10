// src/components/Projects.tsx

const Projects = () => {
  // Proje verilerini güncelleyelim (Resim yolu yerine açıklama ekledik)
  const projectsData = [
    { id: 1, title: 'Historic Townhouse Restoration', location: 'Brussels', year: '2023' },
    { id: 2, title: 'Modern Office Renovation', location: 'Antwerp', year: '2023' },
    { id: 3, title: 'Facadism Project', location: 'Ghent', year: '2024' },
    { id: 4, title: 'Luxury Apartment Interior', location: 'Bruges', year: '2024' },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
      {projectsData.map((project) => (
        <div key={project.id} className="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition-shadow">
          <p className="text-sm text-amber-600 font-semibold mb-2">{project.location} | {project.year}</p>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">{project.title}</h3>
          <p className="text-gray-600">
            A comprehensive project showcasing our expertise in complex restoration and modern renovation techniques.
          </p>
          <a href="#" className="inline-block mt-6 text-amber-500 font-medium hover:underline">
            View Details →
          </a>
        </div>
      ))}
    </section>
  );
};

export default Projects;