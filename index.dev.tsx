/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createRoot } from "react-dom/client";
import App from "./App";

const root = document.getElementById("root");
if (!root) throw new Error("Could not find the portfolio root element.");
createRoot(root).render(<App />);
