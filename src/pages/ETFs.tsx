import { InstrumentDetail, InstrumentDiscovery, InstrumentInvestment } from '../components/invest/InstrumentExperience';
export function ETFs() { return <InstrumentDiscovery kind="etf" />; }
export function ETFDetail() { return <InstrumentDetail kind="etf" />; }
export function ETFInvestment() { return <InstrumentInvestment kind="etf" />; }
