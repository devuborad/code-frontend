import React from 'react';

const Resources = () => {
  // W3Schools resource mappings
  const w3schoolsResources = {
    'HTML': 'https://www.w3schools.com/html/',
    'CSS': 'https://www.w3schools.com/css/',
    'JavaScript': 'https://www.w3schools.com/js/',
    'Python': 'https://www.w3schools.com/python/',
    'Java': 'https://www.w3schools.com/java/',
    'C++': 'https://www.w3schools.com/cpp/',
    'C#': 'https://www.w3schools.com/cs/',
    'React': 'https://www.w3schools.com/react/',
    'Node.js': 'https://www.w3schools.com/nodejs/',
    'SQL': 'https://www.w3schools.com/sql/',
    'PHP': 'https://www.w3schools.com/php/',
    'Bootstrap': 'https://www.w3schools.com/bootstrap/',
    'jQuery': 'https://www.w3schools.com/jquery/',
    'Angular': 'https://www.w3schools.com/angular/',
    'Vue.js': 'https://www.w3schools.com/vue/',
    'TypeScript': 'https://www.w3schools.com/typescript/',
    'Git': 'https://www.w3schools.com/git/',
    'MongoDB': 'https://www.w3schools.com/mongodb/',
    'MySQL': 'https://www.w3schools.com/mysql/',
    'XML': 'https://www.w3schools.com/xml/',
    'JSON': 'https://www.w3schools.com/js/js_json_intro.asp',
    'AJAX': 'https://www.w3schools.com/xml/ajax_intro.asp',
    'REST API': 'https://www.w3schools.com/js/js_api_intro.asp',
  };

  const resourceCategories = [
    {
      title: 'Web Development',
      icon: '🌐',
      resources: [
        { name: 'HTML', url: w3schoolsResources['HTML'], desc: 'Learn HTML - the foundation of web development' },
        { name: 'CSS', url: w3schoolsResources['CSS'], desc: 'Style your websites with CSS' },
        { name: 'JavaScript', url: w3schoolsResources['JavaScript'], desc: 'Master JavaScript programming' },
        { name: 'React', url: w3schoolsResources['React'], desc: 'Build modern web apps with React' },
        { name: 'Node.js', url: w3schoolsResources['Node.js'], desc: 'Server-side JavaScript with Node.js' },
        { name: 'Bootstrap', url: w3schoolsResources['Bootstrap'], desc: 'Responsive web design framework' },
      ]
    },
    {
      title: 'Programming Languages',
      icon: '💻',
      resources: [
        { name: 'Python', url: w3schoolsResources['Python'], desc: 'Learn Python programming' },
        { name: 'Java', url: w3schoolsResources['Java'], desc: 'Master Java programming' },
        { name: 'C++', url: w3schoolsResources['C++'], desc: 'Learn C++ programming' },
        { name: 'C#', url: w3schoolsResources['C#'], desc: 'C# programming tutorials' },
        { name: 'PHP', url: w3schoolsResources['PHP'], desc: 'Server-side scripting with PHP' },
        { name: 'TypeScript', url: w3schoolsResources['TypeScript'], desc: 'TypeScript for modern JavaScript' },
      ]
    },
    {
      title: 'Frontend Frameworks',
      icon: '⚛️',
      resources: [
        { name: 'React', url: w3schoolsResources['React'], desc: 'React.js framework tutorials' },
        { name: 'Angular', url: w3schoolsResources['Angular'], desc: 'Angular framework guide' },
        { name: 'Vue.js', url: w3schoolsResources['Vue.js'], desc: 'Vue.js progressive framework' },
        { name: 'jQuery', url: w3schoolsResources['jQuery'], desc: 'jQuery library tutorials' },
      ]
    },
    {
      title: 'Database & Backend',
      icon: '🗄️',
      resources: [
        { name: 'SQL', url: w3schoolsResources['SQL'], desc: 'Learn SQL database queries' },
        { name: 'MySQL', url: w3schoolsResources['MySQL'], desc: 'MySQL database management' },
        { name: 'MongoDB', url: w3schoolsResources['MongoDB'], desc: 'NoSQL database with MongoDB' },
        { name: 'REST API', url: w3schoolsResources['REST API'], desc: 'RESTful API development' },
        { name: 'AJAX', url: w3schoolsResources['AJAX'], desc: 'Asynchronous JavaScript and XML' },
      ]
    },
    {
      title: 'Web Technologies',
      icon: '🔧',
      resources: [
        { name: 'XML', url: w3schoolsResources['XML'], desc: 'XML data format tutorials' },
        { name: 'JSON', url: w3schoolsResources['JSON'], desc: 'JSON data format guide' },
        { name: 'Git', url: w3schoolsResources['Git'], desc: 'Version control with Git' },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Resources</h1>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Curated learning resources to help you master various domains of computer science and technology.
          </p>
        </div>

        <div className="space-y-8">
          {resourceCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <span className="text-3xl">{category.icon}</span>
                  {category.title}
                </h2>
              </div>
              <div className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.resources.map((resource, idx) => (
                    <a
                      key={idx}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition duration-200 group"
                    >
                      <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition">
                        {resource.name}
                      </h3>
                      <p className="text-sm text-gray-600">{resource.desc}</p>
                      <div className="mt-2 text-primary-600 text-sm font-medium">
                        Visit → <span className="group-hover:underline">{new URL(resource.url).hostname}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary-50 rounded-lg p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Have a resource to suggest?
          </h3>
          <p className="text-gray-600 mb-4">
            We're always looking to expand our resource collection. Contact us with your suggestions!
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Resources;

