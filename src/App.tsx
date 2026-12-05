import './translation/i18n';
import { GlobalOSStyle } from './os/GlobalOSStyle';
import { OSProvider } from './os/osStore';
import { DiscoveriesProvider } from './os/discoveries/DiscoveriesProvider';
import { PresenceProvider } from './os/presence/PresenceProvider';
import { RoomStage } from './os/room/RoomStage';
import { NarratorProvider } from './os/narrator/NarratorProvider';
import Narrator from './os/narrator/Narrator';
import DiscoveryToast from './os/discoveries/DiscoveryToast';
import { useIsMobile } from './os/useBreakpoint';
import { BOTTOM_DEPTH, nestingDepth } from './os/nesting';
import Bottom from './os/components/Bottom';
import Desktop from './os/components/Desktop';
import MobilePortfolio from './mobile/MobilePortfolio';

const depth = nestingDepth();
const atBottom = depth >= BOTTOM_DEPTH;

const App = () => {
  const isMobile = useIsMobile();

  if (atBottom) {
    return (
      <>
        <GlobalOSStyle />
        <DiscoveriesProvider>
          <Bottom />
        </DiscoveriesProvider>
      </>
    );
  }

  return (
    <>
      <GlobalOSStyle />
      {isMobile ? (
        <MobilePortfolio />
      ) : (
        <DiscoveriesProvider>
          <PresenceProvider>
            <OSProvider>
              <NarratorProvider>
                <RoomStage
                  hud={
                    <>
                      <Narrator />
                      {depth === 0 && <DiscoveryToast />}
                    </>
                  }
                >
                  <Desktop />
                </RoomStage>
              </NarratorProvider>
            </OSProvider>
          </PresenceProvider>
        </DiscoveriesProvider>
      )}
    </>
  );
};

export default App;
