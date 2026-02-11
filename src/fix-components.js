const fs = require('fs');
const path = require('path');

// Components that need to be converted to default exports
const componentsToFix = [
  'DigitalIDRegistration',
  'InteractiveMap', 
  'AnalyticsDashboard',
  'MobileTouristApp',
  'DraggableAIAssistant',
  'AgencyDashboard',
  'GPSNavigation'
];

// Logo component to replace figma imports
const logoComponent = `// Logo component - GPS pin style with blue gradient and mountain imagery
const DhruvianLogo = () => (
  <div className="w-8 h-8 relative">
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#1E40AF" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="mountainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      
      {/* GPS Pin Shape */}
      <path 
        d="M16 2C11.6 2 8 5.6 8 10C8 17 16 30 16 30S24 17 24 10C24 5.6 20.4 2 16 2Z" 
        fill="url(#pinGradient)"
        stroke="#1E3A8A" 
        strokeWidth="0.5"
      />
      
      {/* Mountain silhouette inside pin */}
      <g clipPath="url(#pinClip)">
        <path d="M12 12L14 9L16 11L18 8L20 12H12Z" fill="url(#mountainGradient)" opacity="0.8"/>
        <path d="M11 14L13 11L15 13L17 10L19 14H11Z" fill="url(#mountainGradient)" opacity="0.6"/>
      </g>
      
      {/* Center dot */}
      <circle cx="16" cy="10" r="2" fill="white" opacity="0.9"/>
      
      {/* Clip path for mountains */}
      <defs>
        <clipPath id="pinClip">
          <path d="M16 2C11.6 2 8 5.6 8 10C8 17 16 30 16 30S24 17 24 10C24 5.6 20.4 2 16 2Z"/>
        </clipPath>
      </defs>
    </svg>
  </div>
);

`;

componentsToFix.forEach(componentName => {
  const filePath = path.join(__dirname, 'components', `${componentName}.tsx`);
  
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Remove figma imports and add logo component
    content = content.replace(/import.*figma:asset.*\n/g, logoComponent);
    content = content.replace(/import.*ImageWithFallback.*\n/g, '');
    
    // Replace figma image usage with logo component
    content = content.replace(/<img.*src={logoImage}.*\/>/g, '<DhruvianLogo />');
    content = content.replace(/<ImageWithFallback.*\/>/g, '<img src="https://images.unsplash.com/photo-1679340999599-599f2f1f6331" alt="Profile" className="w-24 h-32 object-cover rounded-lg border-2 border-gray-200" />');
    
    // Convert named export to default export
    content = content.replace(/export function (\w+)/g, 'function $1');
    
    // Add default export at the end if not present
    if (!content.includes(`export default ${componentName}`)) {
      content += `\n\nexport default ${componentName};`;
    }
    
    fs.writeFileSync(filePath, content);
    console.log(`Fixed ${componentName}.tsx`);
  }
});

console.log('All components fixed!');