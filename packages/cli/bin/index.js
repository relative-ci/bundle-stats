#!/usr/bin/env node

import { cli } from '../dist/index.mjs';
import packageInfo from '../package.json' with { type: 'json' };

cli(packageInfo);
