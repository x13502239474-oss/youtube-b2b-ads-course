import React from 'react';
import type { DiagramId } from '../../types/course';
import { CrossScreenIntentFlow } from './CrossScreenIntentFlow';
import { LandingPageWireframe } from './LandingPageWireframe';
import { TrackingOciArchitecture } from './TrackingOciArchitecture';
import { AbcdTimelineDiagram } from './AbcdTimelineDiagram';
import { DemandGenChannelMockup } from './DemandGenChannelMockup';
import { FourAudiencesMatrix } from './FourAudiencesMatrix';
import { FunnelMetricsBenchmark } from './FunnelMetricsBenchmark';
import { LaserCase30DayChart } from './LaserCase30DayChart';

export const DiagramRenderer: React.FC<{ diagramId: DiagramId }> = ({ diagramId }) => {
  switch (diagramId) {
    case 'cross-screen-intent':
      return <CrossScreenIntentFlow />;
    case 'landing-page-wireframe':
      return <LandingPageWireframe />;
    case 'tracking-oci-arch':
      return <TrackingOciArchitecture />;
    case 'abcd-timeline':
      return <AbcdTimelineDiagram />;
    case 'demand-gen-channel-mockup':
      return <DemandGenChannelMockup />;
    case 'four-audiences-matrix':
      return <FourAudiencesMatrix />;
    case 'funnel-metrics-benchmark':
      return <FunnelMetricsBenchmark />;
    case 'laser-case-30day-chart':
      return <LaserCase30DayChart />;
    default:
      return null;
  }
};
