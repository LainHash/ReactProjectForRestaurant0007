import fs from 'fs';
import path from 'path';

const pages = [
  { html: 'index.html', tsx: 'app/routes/Home/Index.tsx' },
  { html: 'about.html', tsx: 'app/routes/About/Index.tsx' },
  { html: 'feature.html', tsx: 'app/routes/Feature/Index.tsx' },
  { html: 'team.html', tsx: 'app/routes/Team/Index.tsx' },
  { html: 'menu.html', tsx: 'app/routes/Product/Menu.tsx' },
  { html: 'booking.html', tsx: 'app/routes/Booking/Index.tsx' },
  { html: 'blog.html', tsx: 'app/routes/Blog/Index.tsx' },
  { html: 'single.html', tsx: 'app/routes/Blog/Single.tsx' },
  { html: 'contact.html', tsx: 'app/routes/Contact/Index.tsx' }
];

const templateDir = 'public/food-website-template';

pages.forEach(page => {
  const htmlPath = path.join(templateDir, page.html);
  if (!fs.existsSync(htmlPath)) {
    console.log(`Skipping ${htmlPath}, not found`);
    return;
  }
  
  let content = fs.readFileSync(htmlPath, 'utf8');
  
  // Extract content between Nav Bar End and Footer Start
  const startIndex = content.indexOf('<!-- Nav Bar End -->');
  const endIndex = content.indexOf('<!-- Footer Start -->');
  
  if (startIndex === -1 || endIndex === -1) {
    console.log(`Could not find bounds in ${htmlPath}`);
    return;
  }
  
  let bodyContent = content.substring(startIndex + '<!-- Nav Bar End -->'.length, endIndex);
  
  // Convert HTML to JSX
  bodyContent = bodyContent.replace(/class=/g, 'className=');
  bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
  bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, styleString) => {
    // Basic inline style to object converter, only if needed
    // Usually these templates don't have many complex inline styles
    // Let's just handle simple ones or leave them and let user fix
    // For safety, let's try to convert basic styles.
    const styles = styleString.split(';').filter(s => s.trim()).map(s => {
      const parts = s.split(':');
      if(parts.length < 2) return '';
      let key = parts[0].trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
      return `"${key}": "${parts[1].trim()}"`;
    }).join(', ');
    return `style={{ ${styles} }}`;
  });
  
  // Close unclosed tags (img, input, hr, br)
  bodyContent = bodyContent.replace(/<img([^>]*?)(?<!\/)>/g, '<img$1 />');
  bodyContent = bodyContent.replace(/<input([^>]*?)(?<!\/)>/g, '<input$1 />');
  bodyContent = bodyContent.replace(/<hr([^>]*?)(?<!\/)>/g, '<hr$1 />');
  bodyContent = bodyContent.replace(/<br([^>]*?)(?<!\/)>/g, '<br$1 />');
  
  // Fix iframe allowfullscreen
  bodyContent = bodyContent.replace(/allowfullscreen=""/g, 'allowFullScreen');
  bodyContent = bodyContent.replace(/allowfullscreen/g, 'allowFullScreen');
  
  // Fix tabindex
  bodyContent = bodyContent.replace(/tabindex=/g, 'tabIndex=');
  
  // Fix novalidate
  bodyContent = bodyContent.replace(/novalidate="novalidate"/g, 'noValidate');

  // Fix frameborder
  bodyContent = bodyContent.replace(/frameborder=/g, 'frameBorder=');

  // Fix required="required"
  bodyContent = bodyContent.replace(/required="required"/g, 'required');

  // Fix checked="checked"
  bodyContent = bodyContent.replace(/checked="checked"/g, 'checked');

  // Some links might be `href=""`, react-router might complain but standard `a` tag is fine.
  
  const tsxContent = `import { PageLayout } from "~/components/PageLayout";

export default function Page() {
    return (
        <PageLayout>
            ${bodyContent}
        </PageLayout>
    );
}
`;

  const tsxPath = page.tsx;
  const tsxDir = path.dirname(tsxPath);
  if (!fs.existsSync(tsxDir)) {
    fs.mkdirSync(tsxDir, { recursive: true });
  }
  
  fs.writeFileSync(tsxPath, tsxContent, 'utf8');
  console.log(`Converted ${page.html} -> ${page.tsx}`);
});
