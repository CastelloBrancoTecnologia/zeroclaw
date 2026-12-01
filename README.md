# PR #12459: current OIDC dashboard evidence

Frontend source: `4835fe71a59346605ac185e9efd3e53e660512e7`.
Captured 2026-12-01, English locale, installed Chrome on Windows.

This is the complete built dashboard served by a real local ZeroClaw gateway,
not a component fixture. The gateway was built from this PR's source with
`gateway,agent-runtime`; the frontend bundle is from the revision above. A
temporary OIDC issuer in WSL supplied discovery, JWKS and signed access/ID
tokens through the gateway's actual Authorization Code + PKCE sign-in. No
frontend session, API response or browser speech implementation was mocked.
The earlier gateway binary was built at `b20574605`; subsequent commits only
change frontend grid classes, and the gateway source/API is unchanged.

All account, agent, device, provider and draft data is synthetic. This is a
local test environment, not the former deployment. The signed-in account is
an administrator with Config and Chat grants. The captured browser has no
paired bearer token; a separate local test registration supplies the one
device shown in the administrator selector.

## Observed interaction

1. Sign in through the real OIDC redirect/code exchange.
2. Open Config, Other, Browser Voice and Audio. The default selected target
   is **This browser (signed-in account)** and the registered device remains
   visible as a separate option.
3. Enable dictation and reading, choose the OS-provided local Microsoft Daniel
   voice, reload, and confirm both choices remain enabled.
4. Open the actual agent chat. Its microphone and speaker controls appear
   beside the composer. Enter only the synthetic draft shown, leaving it
   unsent. Capture the whole interface at 390 and 1440 px widths.
5. Check narrow Settings: both fieldsets and every visible input/button end
   at or before x=356 in the 390 px viewport. The earlier fieldset and nested
   selector min-content overflow is corrected. Long voice names truncate
   inside their control; explanatory text wraps.

No JavaScript page errors were recorded. The browser reported a downloadable
local recognition pack; no pack was installed and no physical microphone or
audible-playback acceptance is claimed. No model prompt was submitted.
The expiry/audio and pending-save behavior is covered separately by the
45-test voice suite and auth-provider regressions, not by these still images.

## Captures

- [Administrator Settings, desktop, 1440 x 1280](settings-desktop.png)
- [Administrator target selector, narrow, 390 x 844](settings-narrow-selector.png)
- [Enabled voice settings, narrow, 390 x 844](settings-narrow-controls.png)
- [Unpaired OIDC chat and composer, desktop, 1440 x 1080](chat-desktop.png)
- [Unpaired OIDC chat and composer, narrow, 390 x 844](chat-narrow.png)
- [Sanitized browser assertions](browser-evidence.json)

These images replace the earlier tiny chat-control crops for responsive
presentation evidence. Earlier deployment captures remain historical evidence
at their own documented source revisions.
