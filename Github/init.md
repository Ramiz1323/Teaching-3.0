# Initialize and Push a Git Repository

Use the following commands to initialize a local Git repository, create its
first commit, connect it to GitHub, and push the `main` branch.

## 1. Initialize the Repository

Open Git Bash in the project directory and run:

```bash
git init
```

Expected output:

```text
Initialized empty Git repository in D:/College/Web Development(1)/Teaching-Srijan/.git/
```

## 2. Stage the Files

Add all files in the project to the staging area:

```bash
git add .
```

## 3. Create the First Commit

Create a commit with a descriptive message:

```bash
git commit -m "Create index.js"
```

Example output:

```text
[main (root-commit) 4875894] Create index.js
 1 file changed, 0 insertions(+), 0 deletions(-)
 create mode 100644 Day01-Js Intro/index.js
```

## 4. Connect the Local Repository to GitHub

Add the GitHub repository as the `origin` remote:

```bash
git remote add origin https://github.com/Ramiz1323/Teaching-3.0.git
```

## 5. Push the `main` Branch

Push the local `main` branch to GitHub:

```bash
git push -u origin main
```

The `-u` option sets `origin/main` as the upstream branch, so future pushes
can be made with `git push`.

Example output:

```text
Enumerating objects: 4, done.
Counting objects: 100% (4/4), done.
Writing objects: 100% (4/4), 273 bytes | 273.00 KiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Ramiz1323/Teaching-3.0.git
 * [new branch]      main -> main
```
