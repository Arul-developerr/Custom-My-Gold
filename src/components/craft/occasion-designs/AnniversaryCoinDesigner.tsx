import { DesignerEditor, type DesignerProps } from '../DesignerEditor';
import { getOccasion } from '../../../data/occasionData';
export function AnniversaryCoinDesigner(props: DesignerProps) { return <DesignerEditor {...props} occasion={getOccasion('anniversary')} />; }
