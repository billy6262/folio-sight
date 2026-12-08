# Deploying to the Pi

The portfolio is static files. Apache2 serves them directly — no container, no
application server, no proxy pass. The existing `orca.*` and `cook.*` vhosts are
not touched by any of this.

## 1. Build

```bash
docker compose run --rm build
```

That writes hashed assets into `./dist`. Everything the site needs is in there.

## 2. Copy to the document root

Upload the *contents* of `dist/` (not the folder itself) to
`/var/www/amdorchak.top/` on the Pi.

Via WinSCP: connect, navigate to `/var/www/amdorchak.top/`, and drag the contents
of `dist` across, replacing what is there.

Via scp, from the project folder:

```bash
scp -r dist/* pi@<pi-host>:/var/www/amdorchak.top/
```

If the document root does not exist yet:

```bash
sudo mkdir -p /var/www/amdorchak.top && sudo chown -R $USER:www-data /var/www/amdorchak.top
```

## 3. Install the vhost — once

```bash
sudo a2enmod rewrite headers ssl
sudo cp amdorchak-top.conf /etc/apache2/sites-available/
sudo a2ensite amdorchak-top
sudo apache2ctl configtest && sudo systemctl reload apache2
```

Before enabling it, open `amdorchak-top.conf` and point `SSLCertificateFile` and
`SSLCertificateKeyFile` at wherever the Cloudflare origin certificate already
lives on the host — match whatever the orca vhost uses. The paths in the file
are a placeholder.

## 4. Verify

The one thing that actually breaks on a static SPA is deep linking. After
deploying, load this URL directly in a fresh tab and hard-refresh it:

```
https://amdorchak.top/projects/orca-tracker
```

If it renders the case study, the rewrite rules are correct. If Apache returns
404, `mod_rewrite` is not enabled or the `<Directory>` block is not matching the
document root.

Then confirm `orca.amdorchak.top` and `cook.amdorchak.top` still serve normally.

## Redeploying

Repeat steps 1 and 2. `index.html` is sent with `no-cache`, and every asset
filename is content-hashed, so visitors pick up a new deploy on their next load
without a hard refresh.
