import { useApp } from '../context/AppContext';
import { draftConfiguration, MAX_MESSAGE_LENGTH, type CoinFace, type CoinPurity, type CoinSide, type OccasionId } from '../data/coinData';
export function useCoinCustomization() {
  const { coinDraft: draft, setCoinDraft } = useApp();
  const updateFace = (patch: Partial<CoinFace>, side: CoinSide = draft.side) => setCoinDraft(current => {
    const faces = current.customizations[current.occasion];
    return { ...current, customizations: { ...current.customizations, [current.occasion]: { ...faces, [side]: { ...faces[side], ...patch } } } };
  });
  return { draft, config: draftConfiguration(draft), face: draft.customizations[draft.occasion][draft.side],
    selectOccasion: (occasion: OccasionId) => setCoinDraft(current => ({ ...current, occasion })),
    selectSide: (side: CoinSide) => setCoinDraft(current => ({ ...current, side })),
    setMessage: (message: string) => updateFace({ message: Array.from(message).slice(0, MAX_MESSAGE_LENGTH).join('') }),
    setWeight: (weight: number) => setCoinDraft(current => ({ ...current, weight })),
    setPurity: (purity: CoinPurity) => setCoinDraft(current => ({ ...current, purity })),
    setGift: (gift: boolean) => setCoinDraft(current => ({ ...current, gift })), updateFace,
  };
}
