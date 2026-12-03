# Andrew Serra

Personal site and blog, built with Jekyll and [Minima](https://github.com/jekyll/minima) 2.5.1 (the theme GitHub Pages serves). Those styles and base layouts live in this repo so the theme gem's RSS plugin stays disabled. GitHub Pages publishes the `main` branch. To publish, add a Markdown file and push.

In the repository settings, set Pages to deploy from the `main` branch at the repository root.

## Write a new post

Add a file in `_posts` named `YYYY-MM-DD-short-title.md`. The date in the filename is the publication date. Use `Opinions` or `Projects` for `category`.

````markdown
---
layout: post
title: "Post title"
date: 2026-12-03
category: Opinions
---

Write the post in Markdown.

```python
print("fenced code blocks are highlighted")
```
````

The post is listed on the home page and on its category page, newest first. Two sample posts in `_posts` show the format.

## Preview locally

Install Ruby 3, then from the repository root. macOS system Ruby 2.6 is too old for the GitHub Pages gems; Homebrew Ruby 3.4 works. If `ruby -v` is 2.6, put Homebrew's Ruby on your `PATH` first.

```bash
bundle install
bundle exec jekyll serve
```

Open [http://127.0.0.1:4000](http://127.0.0.1:4000). Stop the server with Ctrl-C.

`bundle exec jekyll build` writes the finished site into `_site`.
