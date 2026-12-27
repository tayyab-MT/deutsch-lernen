import {defineConfig} from '@playwright/test'

export default defineConfig({testDir:'tests',testMatch:'tests/*.spec.ts',use:{channel:'chrome'}})
