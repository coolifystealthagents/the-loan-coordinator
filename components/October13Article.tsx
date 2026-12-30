import Image from 'next/image';
import Link from 'next/link';
import {Fragment} from 'react';
import TocSync from './TocSync';
import {site} from '@/lib/site';
import type {October13Blog} from '@/lib/october13-blog';
import type {October13Research} from '@/lib/october13-research';

const middleAfter=(count:number)=>Math.min(2,Math.max(0,count-1));

function ArticleBanner({position,eyebrow,heading,body,linkId}:{position:'top'|'middle'|'bottom';eyebrow:string;heading:string;body:string;linkId:string}) {
  return <aside className={`owner-sheet-banner owner-banner-${position}`} data-article-banner={position}>
    <div className="owner-banner-copy">
      <p className="owner-banner-eyebrow">{eyebrow}</p>
      <h3>{heading}</h3>
      <p className="owner-banner-text">{body}</p>
    </div>
    <Link className="owner-sheet-banner-button" id={linkId} href="/contact-us" data-banner-cta="true">Discuss your workflow</Link>
  </aside>;
}

export function October13BlogArticle({article}:{article:October13Blog}) {
  const mid=middleAfter(article.sections.length);
  return <ArticleShell type="Blog" article={article} body={<>
    <ArticleBanner position="top" eyebrow="Document workflow" heading="Keep the document review path clear" body="Share the queue, the documents, and the review points so the next step stays clear." linkId="cta-blog-top-consultation"/>
    <div className="card"><b>Operational checklist</b><ul>{article.checklist.map(item=><li key={item}>{item}</li>)}</ul></div>
    {article.sections.map((section,index)=><Fragment key={section.heading}>
      <section>
        <h2 id={tocId(section.heading)}>{section.heading}</h2>
        {section.paragraphs.map(paragraph=><p key={paragraph}><InlineText text={paragraph}/></p>)}
      </section>
      {index===mid&&<ArticleBanner position="middle" eyebrow="Workflow check" heading="Make the handoff easier to review" body="Start with one recurring task and one accountable owner, then map the scope and review points." linkId="cta-blog-middle-consultation"/>}
    </Fragment>)}
    <p className="article-note">This operational guide is educational and does not replace legal, compliance, credit, or underwriting review.</p>
    <Related type="blog" slugs={article.related}/>
    <ArticleBanner position="bottom" eyebrow="Next step" heading="Build a clearer coordination record" body="Choose one recurring file movement, define its evidence and escalation boundary, and review the retained record with the accountable owner." linkId="cta-blog-final-consultation"/>
  </>}/>;
}

export function October13ResearchArticle({article}:{article:October13Research}) {
  const mid=middleAfter(article.sections.length);
  return <ArticleShell type="Research" article={article} body={<>
    <ArticleBanner position="top" eyebrow="Research briefing" heading="Keep the review method clear" body="Share the queue, the evidence, and the review points so the next step stays clear." linkId="cta-research-top-consultation"/>
    <div className="card"><b>Research proposition</b><p>{article.thesis}</p><ul>{article.questions.map(item=><li key={item}>{item}</li>)}</ul></div>
    {article.sections.map((section,index)=><Fragment key={section.heading}>
      <section><h2 id={tocId(section.heading)}>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</section>
      {index===mid&&<ArticleBanner position="middle" eyebrow="Workflow check" heading="Make the handoff easier to review" body="Start with one recurring task and one accountable owner, then map the scope and review points." linkId="cta-research-middle-consultation"/>}
    </Fragment>)}
    <h2>Authoritative sources reviewed</h2><ol className="source-list">{article.sources.map(source=><li key={source.url}><a href={source.url} rel="nofollow noopener">{source.label}</a></li>)}</ol>
    <p className="article-note">Sources were reviewed for workflow context. This brief reports an original operational method and makes no lending or compliance conclusion.</p>
    <Related type="research" slugs={article.related}/>
    <ArticleBanner position="bottom" eyebrow="Next step" heading="Build a clearer coordination record" body="Choose one recurring file movement, define its evidence and escalation boundary, and review the retained record with the accountable owner." linkId="cta-research-final-consultation"/>
  </>}/>;
}

const tocId=(value:string)=>value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');

function ArticleShell({type,article,body}:{type:'Blog'|'Research';article:October13Blog|October13Research;body:React.ReactNode}) {
  return <section className="section owner-article-page"><TocSync /><div className="wrap">
    <header className="owner-split-hero">
      <div className="owner-hero-copy">
        <p className="eyebrow">{type} · {article.category}</p>
        <h1>{article.title}</h1>
        <p className="lede">{article.excerpt}</p>
        <p className="article-byline">{site.brand} Editorial Team · Published <time dateTime={article.publishedAt}>{article.visibleDate}</time> · {article.readingMinutes} minute read</p>
      </div>
      <figure className="owner-hero-media">
        <Image className="owner-hero-image" src={article.thumbnail} alt={article.title} width={1200} height={630} priority/>
      </figure>
    </header>
    <div className="article-layout owner-article-grid">
      <article className="prose article-body" data-article-body>{body}</article>
      <aside className="sidebar article-sidebar owner-article-rail owner-full-height-sidebar" aria-label="Article navigation and consultation" data-article-sidebar>
        <nav className="article-toc card owner-toc-card" aria-label="Table of contents">
          <h2>Table of contents</h2>
          <ol>{article.sections.map(section=><li key={section.heading}><a href={`#${tocId(section.heading)}`}>{section.heading}</a></li>)}</ol>
        </nav>
        <div className="card owner-details-card">
          <h2>Publication details</h2>
          <p><b>Published:</b> {article.visibleDate}</p>
          <p><b>Category:</b> {article.category}</p>
          <p><b>Editorial review:</b> Complete</p>
        </div>
        <div className="card owner-sidebar-card">
          <h3>Plan the next step</h3>
          <p>Talk through the workflow, its boundaries, and the support it needs.</p>
          <Link className="owner-sidebar-cta" data-sidebar-cta href="/contact-us">Book a free consultation</Link>
        </div>
      </aside>
    </div>
  </div></section>;
}

function Related({type,slugs}:{type:'blog'|'research';slugs:string[]}) {
  return <section><h2>Related {type} reading</h2><ul>{slugs.map(slug=><li key={slug}><Link href={'/'+type+'/'+slug}>{slug.split('-').map(word=>word[0].toUpperCase()+word.slice(1)).join(' ')}</Link></li>)}</ul></section>;
}

function InlineText({text}:{text:string}) {
  const parts=text.split(/(\[[^\]]+\]\([^)]+\)|<strong>.*?<\/strong>)/g);
  return <>{parts.map((part,index)=>{
    const link=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if(link)return <a key={index} href={link[2]}>{link[1]}</a>;
    const bold=part.match(/^<strong>(.*?)<\/strong>$/);
    if(bold)return <strong key={index}>{bold[1]}</strong>;
    return part?<span key={index}>{part}</span>:null;
  })}</>;
}
