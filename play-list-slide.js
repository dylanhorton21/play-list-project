/**
 * Copyright 2026 interested-learner
 * @license Apache-2.0, see LICENSE for full text.
 */
import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";
import { I18NMixin } from "@haxtheweb/i18n-manager/lib/I18NMixin.js";

export class PlayListSlide extends DDDSuper(I18NMixin(LitElement)) {
  static get tag() {
    return "play-list-slide";
  }

  constructor() {
    super();
    this.topHeading = "";
    this.secondHeading = "";
  }

  static get properties() {
    return {
      ...super.properties,
      topHeading: { type: String, attribute: "top-heading" },
      secondHeading: { type: String, attribute: "second-heading" },
    };
  }

  static get styles() {
    return [
      super.styles,
      css`
        :host {
          display: block;
          width: 100%;
          box-sizing: border-box;
        }

        .slide {
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 420px;
          box-sizing: border-box;
          padding: var(--ddd-spacing-8);
          background: var(--ddd-theme-default-white);
          border-radius: var(--ddd-radius-xl);
          box-shadow: var(--ddd-boxShadow-sm);
          overflow: hidden;
        }

        .top-heading {
          font-family: var(--ddd-font-navigation);
          font-size: var(--ddd-font-size-xs, 12px);
          font-weight: var(--ddd-font-weight-bold);
          color: var(--ddd-theme-default-link, blue);
          text-transform: uppercase;
          margin: 0 0 var(--ddd-spacing-2) 0;
          letter-spacing: var(--ddd-ls-72-lg);
          flex: 0 0 auto;
        }

        .second-heading {
          font-family: var(--ddd-font-primary);
          font-size: var(--ddd-font-size-xl, 28px);
          font-weight: var(--ddd-font-weight-black);
          color: var(--ddd-theme-default-nittanyNavy, #1e407c);
          margin: 0 0 var(--ddd-spacing-4) 0;
          line-height: 1.1;
          flex: 0 0 auto;
        }

        .accent {
          width: 60px;
          height: 3px;
          background-color: var(--ddd-theme-default-link);
          margin-bottom: var(--ddd-spacing-6);
          flex: 0 0 auto;
        }

        .scroll-content {
          flex: 1 1 auto;
          min-height: 0;
          overflow-y: auto;
          overflow-x: hidden;
          padding-right: var(--ddd-spacing-2);
          font-family: var(--ddd-font-secondary);
          line-height: var(--ddd-lh-md);
          color: var(--ddd-theme-default-coalyGray);
          word-break: break-word;
        }

        .scroll-content ::slotted(*) {
          margin-top: 0;
        }

        .scroll-content::-webkit-scrollbar {
          width: 8px;
        }

        .scroll-content::-webkit-scrollbar-track {
          background: transparent;
        }

        .scroll-content::-webkit-scrollbar-thumb {
          background: var(--ddd-theme-default-limestoneGray);
          border-radius: var(--ddd-radius-sm);
        }

        @media (max-width: 768px) {
          .slide {
            height: 320px;
            padding: var(--ddd-spacing-4);
          }

          .second-heading {
            font-size: var(--ddd-font-size-l);
          }
        }
      `,
    ];
  }

  render() {
    return html`
      <div class="slide">
        <p class="top-heading">${this.topHeading}</p>
        <h2 class="second-heading">${this.secondHeading}</h2>
        <div class="accent"></div>
        <div class="scroll-content">
          <slot></slot>
        </div>
      </div>
    `;
  }
}

globalThis.customElements.define(PlayListSlide.tag, PlayListSlide);