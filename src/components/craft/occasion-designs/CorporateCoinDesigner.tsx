import { DesignerEditor, type DesignerProps } from '../DesignerEditor';
import { getOccasion } from '../../../data/occasionData';
export function CorporateCoinDesigner(props: DesignerProps) { return <DesignerEditor {...props} occasion={getOccasion('corporate')} />; }
