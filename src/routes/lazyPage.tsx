import { createElement, lazy, type ComponentType } from 'react';
import { loadPageModule, peekPageModule } from '../utils/preloadRoute';

/** Preloaded modules render synchronously; unresolved modules use Suspense. */
export function lazyPage<Props extends object = Record<string, never>>(moduleName: string, exportName: string) {
  const Deferred = lazy(async () => {
    const module = await loadPageModule(moduleName);
    return { default: module[exportName] as ComponentType<Props> };
  });
  return function LoadedPage(props: Props) {
    const module = peekPageModule(moduleName);
    const Page = module ? module[exportName] as ComponentType<Props> : Deferred;
    return createElement(Page, props);
  };
}
