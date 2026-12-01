// Keep the programme's name intact without disabling translation of the page.
const pattern=/\bCSR(?:\d{2})?\b/gi;
const protectedSelector='[data-csr-acronym]';
const excluded='script,style,noscript,textarea,input,select,option,code,pre,[contenteditable="true"]';

function protectText(node:Text){
 const parent=node.parentElement;if(!parent||parent.closest(excluded))return;
 if(parent.closest(protectedSelector))return;
 const matches=Array.from(node.data.matchAll(pattern));if(!matches.length)return;
 // Protect only the SVG text containing the acronym, not the whole diagram.
 const svg=parent.closest('svg');if(svg){parent.setAttribute('translate','no');parent.classList.add('notranslate');return}
 if(parent.closest('[translate="no"],.notranslate'))return;
 const fragment=document.createDocumentFragment();let offset=0;
 for(const match of matches){
  fragment.append(node.data.slice(offset,match.index));
  const term=document.createElement('span');term.translate=false;term.className='notranslate';term.dataset.csrAcronym=match[0].toUpperCase();term.textContent=term.dataset.csrAcronym;
  fragment.append(term);offset=match.index!+match[0].length;
 }
 fragment.append(node.data.slice(offset));node.replaceWith(fragment);
}

function protect(root:Node){
 if(root.nodeType===Node.TEXT_NODE){protectText(root as Text);return}
 if(root.nodeType!==Node.ELEMENT_NODE&&root.nodeType!==Node.DOCUMENT_FRAGMENT_NODE)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes:Text[]=[];
 while(walker.nextNode())nodes.push(walker.currentNode as Text);
 nodes.forEach(protectText);
}

protect(document.body);
