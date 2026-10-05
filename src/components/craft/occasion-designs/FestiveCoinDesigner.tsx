import { DesignerEditor, type DesignerProps } from '../DesignerEditor';
import { getOccasion } from '../../../data/occasionData';
export function FestiveCoinDesigner(props: DesignerProps) { return <DesignerEditor {...props} occasion={getOccasion('festive')} />; }
