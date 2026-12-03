import './translation/i18n';
import { GlobalOSStyle } from './os/GlobalOSStyle';
import { OSProvider } from './os/osStore';
import { DiscoveriesProvider } from './os/discoveries/DiscoveriesProvider';
import { NarratorProvider } from './os/narrator/NarratorProvider';
import { useIsMobile } from './os/useBreakpoint';
import Desktop from './os/components/Desktop';
import MobilePortfolio from './mobile/MobilePortfolio';

const App = () => {
  const isMobile = useIsMobile();
  return (
    <>
      <GlobalOSStyle />
      {isMobile ? (
        <MobilePortfolio />
      ) : (
        <DiscoveriesProvider>
          <OSProvider>
            <NarratorProvider>
              <Desktop />
            </NarratorProvider>
          </OSProvider>
        </DiscoveriesProvider>
      )}
    </>
  );
};

export default App;
