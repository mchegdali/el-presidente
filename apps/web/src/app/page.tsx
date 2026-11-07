import { PapelPicado } from '@/components/ui/Decor/Decor';
import { Footer } from '@/components/ui/Footer/Footer';
import { Page } from '@/components/ui/Page/Page';
import { Hero } from '@/features/home/Hero';
import { HomeForms } from '@/features/home/HomeForms';
import { Rules } from '@/features/rules/Rules';

// Page entièrement statique : la session est lue côté client.
export default function Home() {
  return (
    <>
      <PapelPicado />
      <Page>
        <Hero />
        <HomeForms />
        <Rules />
        <Footer />
      </Page>
    </>
  );
}
