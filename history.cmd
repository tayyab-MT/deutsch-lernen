@echo off
git --git-dir="%~dp0.poc-history" --work-tree="%~dp0." %*
