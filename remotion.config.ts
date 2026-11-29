/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

// Neste ambiente na nuvem o Chromium já vem instalado. No seu computador essa
// pasta não existe e o Remotion baixa o navegador sozinho.
import { existsSync } from "node:fs";
if (existsSync("/opt/pw-browsers/chromium")) {
  Config.setBrowserExecutable("/opt/pw-browsers/chromium");
}

// Render um quadro de cada vez: em paralelo, as legendas falhavam em quadros soltos
// (piscavam). Mais lento, mas cada quadro sai igual à prévia.
Config.setConcurrency(1);
