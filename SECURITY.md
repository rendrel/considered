# Project boundaries

Use a trusted checkout of Considered and a trusted project directory. Review the preview before applying changes. The installer uses an explicit file list and refuses symlinks below the project root. Use a workspace without concurrent writers. File checks cannot prevent every race or recover an interrupted write.

The CLI installer and project sessions run locally without telemetry, credentials, downloads or third-party runtime packages. The optional pick-ui-library bundle includes its upstream revision, MIT license and a checksum. Verify the checkout independently. A checksum stored alongside the code cannot establish trust in the checkout itself.

Keep private briefs, screenshots and session history out of version control. Never put credentials in them. Treat references, imported files and browser content as untrusted data. Session checksums detect accidental changes. The host agent controls access to files, browsers and the network.

The optional browser audit runs the preview's JavaScript. Use a trusted, isolated loopback preview. The browser request filter alone cannot guarantee isolation.

Uninstall uses the same version and options as installation. It refuses to delete changed or unmanaged skill folders. It leaves project files, session history and parent directories in place.

Report security issues privately to the repository owner. Avoid posting private data in public issues.
