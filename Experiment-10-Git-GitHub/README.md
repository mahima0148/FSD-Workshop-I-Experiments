# Experiment 10: Git & GitHub Workflow

## Aim
Demonstrate repository structure, `.gitignore` hygiene, branching, commits, pull requests, and remote synchronization for `FSD-Workshop-I-Experiments`.

## Core Git Commands
```bash
git status -s
git switch -c exp-10-workflow
git add Experiment-10-Git-GitHub
git commit -m "Experiment 10: Git and GitHub workflow"
git push -u origin exp-10-workflow
```

## Verification Script
```powershell
powershell -ExecutionPolicy Bypass -File .\Experiment-10-Git-GitHub\scripts\verify-repo.ps1
```
