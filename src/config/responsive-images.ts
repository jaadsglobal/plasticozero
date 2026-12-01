import assets from './image-assets.json';
type ImageAsset={width:number;height:number;variants:{src:string;width:number}[]};
const manifest=assets as Record<string,ImageAsset>;
export function imageAttrs(src:string,sizes='(max-width: 600px) calc(100vw - 40px), (max-width: 1000px) 50vw, 640px'){
 const asset=manifest[src];if(!asset)return {src};
 const fallback=asset.variants.find(item=>item.width>=640)||asset.variants.at(-1)!;
 return {src:fallback.src,srcset:asset.variants.map(item=>`${item.src} ${item.width}w`).join(', '),sizes};
}
