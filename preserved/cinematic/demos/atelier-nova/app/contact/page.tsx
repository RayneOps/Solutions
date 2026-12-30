import { demoPath } from "../../demo-paths";
import { EnquiryForm } from '../../components/enquiry-form';
import { PageIntro, Photograph } from '../../components/visuals';
import { pageMetadata } from '../../data/metadata';
import { photo } from '../../data/projects';

const detail = photo('still-detail', 'Sunlit architectural interior with pale surfaces and full-height windows', 'center 44%');

export const metadata = pageMetadata(
  'Contact',
  'Explore the ATELIER NOVA studio enquiry experience. This fictional demonstration validates project enquiries in your browser.',
  demoPath('/contact'),
  detail,
);

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const { type } = await searchParams;
  const projectType = typeof type === 'string' ? type : undefined;

  return (
    <div className="page-enter">
      <PageIntro label="Contact the studio" title="Tell us about" accent="your project."
        description="Share the setting, the kind of space you have in mind and what you hope to achieve." />
      <div className="wrap contact-grid">
        <section aria-label="Project enquiry"><EnquiryForm key={projectType} projectType={projectType} /></section>
        <aside className="contact-aside">
          <Photograph image={detail} className="contact-photo" />
          <div>
            <h2>Studio details</h2>
            <p className="eyebrow">Fictional demo contact details</p>
            <p>studio@atelier-nova.example</p>
            <p>+44 20 7946 0958</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
