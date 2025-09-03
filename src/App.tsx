import type { Component } from 'solid-js';

import styles from './App.module.css';

import { onCleanup } from "solid-js";

import "@awesome.me/webawesome/dist/components/split-panel/split-panel.js";
import { WaRepositionEvent } from "@awesome.me/webawesome";

// Tell typescript about custom elements and prop: syntax etc
declare module 'solid-js' {
  namespace JSX {
    type ElementProps<T> = {
      // Add both the element's prefixed properties and the attributes
      [K in keyof T]: Props<T[K]> & HTMLAttributes<T[K]>;
    }
    // Prefixes all properties with `prop:` to match Solid's property setting syntax
    type Props<T> = {
      [K in keyof T as `prop:${string & K}`]?: T[K];
    }
    interface IntrinsicElements extends ElementProps<HTMLElementTagNameMap> {
    }

    interface CustomEvents extends HTMLElementEventMap {
      "wa-reposition": WaRepositionEvent; // Matches `on:wa-reposition`
    }
  }
}

const App: Component = () => {
  // Add and cleanup glboal event listener inside an element so
  // that the event listener doesn't get duplicated every hot reload
  const reconnect = ({ target }: any) => {
    target.disconnectedCallback();
    target.connectedCallback();
  }
  document.addEventListener('wa-reposition', reconnect);
  onCleanup(() => document.removeEventListener('wa-reposition', reconnect));

  return (
    <div class={styles.App}>
      <wa-split-panel style={{
        height: "100%"
      }}>
        <wa-split-panel slot="start" prop:orientation="vertical" prop:position={60} prop:primary="start">
          <div slot="start" style="background-color: orange">A</div>
          <div slot="end" style="background-color: lightgreen">B</div>
        </wa-split-panel>
        <wa-split-panel slot="end" prop:orientation="vertical" prop:positionInPixels={800} prop:primary="start">
          <div slot="start" style="background-color: blue">C</div>
          <div slot="end" style="background-color: yellow">D</div>
        </wa-split-panel>
      </wa-split-panel>
    </div>
  );
};

export default App;
