/**
 * Copyright 2026 interested-learner
 * @license Apache-2.0, see LICENSE for full text.
 */
import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";
import { I18NMixin } from "@haxtheweb/i18n-manager/lib/I18NMixin.js";

export class PlayListDots extends DDDSuper(I18NMixin(LitElement)) {
  static get tag() {
    return "play-list-dots";
  }
  static get properties(){
    return {
        ...super.properties,
        count: {type: Number},
        index: {type: Number},
    };
  }
  constructor(){
    super();
    this.count = 0;
    this.index = 0;
  }
  static get styles(){
    return [
        super.styles,
        css`
        :host{
            display: flex;
          justify-content: center;
          align-items: center;
          gap: var(--ddd-spacing-3);
          padding: var(--ddd-spacing-3) 0;
          flex-wrap: wrap;
        }
        .dot{
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 2px solid transparent;
        background: var(--ddd-theme-default-limestoneGray);
        cursor: pointer;
        padding: 0;
        transition: 0.2s all ease;
        }
        .dot:hover,
        .dot:focus-visible {
            background: var(--ddd-theme-default-limestoneMax);
            outline: 2px solid var(--ddd-theme-default-link);
            outline-offset: 2px;
        }
        .dot.active{
            background: var(--ddd-theme-default-link);
            transform:scale(1.2);
        }
        @media(prefers-color-scheme: dark){
            .dot{
                background:var(--ddd-theme-default-coalyGray);
            }
        }`,
    ];
  }
  click(i){
    this.dispatchEvent(
        new CustomEvent("play-list-index-changed", {
           composed: true,
           bubbles: true,
           detail: {index: i} 
        })
    );
  }
  render(){
    return html`
    ${Array.from({length: this.count},(_,i) => html`
    <button
    class="dot ${i === this.index ? "active" : ""}"
    @click=${() => this.click(i)}
    aria-selected = "${i === this.index}"
    aria-label = "Go to slide ${i+1}"></button>
    `)}`;
  }
}
globalThis.customElements.define(PlayListDots.tag, PlayListDots);
  
