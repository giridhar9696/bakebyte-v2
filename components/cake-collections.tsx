import { MorphGallery } from "@/components/ui/morph-gallery";
import collections from "@/src/cake-collections.json";

export function CakeCollections() {
  return <div className="cake-collections container">
    <div className="collection-intro"><p className="collection-eyebrow">A cake for every chapter</p><h2>Find your kind of celebration.</h2><p>Explore our homemade creations by occasion. Open any design for a closer look, then make it your own.</p></div>
    <nav className="collection-nav" aria-label="Cake categories">{collections.map(category => <a key={category.id} href={`#${category.id}`}>{category.name}<span>{category.items.length}</span></a>)}</nav>
    {collections.map(category => <section className="cake-collection" id={category.id} key={category.id} aria-labelledby={`${category.id}-title`}>
      <div className="collection-heading"><h2 id={`${category.id}-title`}>{category.name}</h2><p>{category.items.length} designs · Select a photo to explore</p></div>
      <MorphGallery items={category.items} tint="#382116" duration={0.85}/>
    </section>)}
  </div>;
}
