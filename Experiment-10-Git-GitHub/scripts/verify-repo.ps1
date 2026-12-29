Write-Output "=== Branch & Remote ==="
git branch -vv
git remote -v

Write-Output "=== Status ==="
git status -s

Write-Output "=== Recent Commits ==="
git log -n 5 --oneline

Write-Output "=== Experiment Folders ==="
Get-ChildItem -Directory | Where-Object { $_.Name -like "Experiment-*" } | Select-Object -ExpandProperty Name
