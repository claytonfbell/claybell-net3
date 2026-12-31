---
description: Build, smoke-test, and deploy Claybell Keyboards with ./deploy.sh
---

Deploy Claybell Keyboards by running the repository's deployment script from the project root.

The optional arguments supplied to this command are: $ARGUMENTS

- If no arguments were supplied, run `./deploy.sh` with no arguments to deploy via the default `webserver` SSH alias.
- If a single SSH target was supplied, such as `root@other.host`, pass it as the one argument to `./deploy.sh`. Do not accept flags or pass anything other than that target.
- Run the script in the foreground, let it build the image, smoke-test it, transfer it, restart the container, and verify the remote response. Do not skip or replace any of its checks.
- Do not modify repository files, commit, push to any git remote, or deploy by hand.
- Report the build and smoke-test output, the remote verification, and the final site URL. If any step fails, stop and show the relevant error.
