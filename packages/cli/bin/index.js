#!/usr/bin/env node

import { cli } from '../lib/index.mjs';
import packageInfo from '../package.json' with { type: 'json' };

cli(packageInfo);
