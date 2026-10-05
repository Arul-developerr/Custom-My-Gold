import { DesignerEditor, type DesignerProps } from '../DesignerEditor';
import { getOccasion } from '../../../data/occasionData';
export function BirthdayCoinDesigner(props: DesignerProps) { return <DesignerEditor {...props} occasion={getOccasion('birthday')} />; }
