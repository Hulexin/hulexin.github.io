import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 1. Shopify 知识库文档（按 group 分组 + order 排序）
const shopify = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/shopify' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    group: z.string().default('基础流程'),
    order: z.number().default(1),
    updatedAt: z.coerce.date().optional(),
  }),
});

// 2. 跨境出海文章（SEO、GEO、广告投放等）
const crossBorder = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cross-border' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    topic: z.string().default('独立站增长'),
    tags: z.array(z.string()).default([]),
    readingTime: z.string().default('5 分钟'),
    highlight: z.string().optional(),
  }),
});

// 3. AI 实践与创作（支持分类 + 标签筛选）
const ai = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ai' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    topic: z.string().default('AI 工作流'), // 用于 AI Lab 顶部分类筛选
    tags: z.array(z.string()).default([]),
    readingTime: z.string().default('5 分钟'),
    highlight: z.string().optional(),
  }),
});

export const collections = { shopify, crossBorder, ai };
