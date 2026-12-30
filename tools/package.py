"""Assemble a local Windows build from the checked-in interface and the v2 server."""
from hashlib import sha256
from pathlib import Path, PurePosixPath
from zipfile import ZipFile, ZIP_DEFLATED
import argparse
import tempfile

ROOT = Path(__file__).resolve().parents[1]
BUNDLE = ROOT / "downloads" / "IchinoseLoki-v2-windows.zip"
PACKAGE = "IchinoseLoki-v2"
SERVER = "vcclient-server.exe"
EXPECTED = "e6f7b056cecb0080f1b290ce0123d16d4282abdef81435666ceba61fe5724421"
NOTICES = {"LICENSE.txt", "THIRD-PARTY-LICENSES.txt"}


def assemble(check):
    content = {}
    with ZipFile(BUNDLE) as release:
        for entry in release.infolist():
            if entry.is_dir():
                continue
            rel = PurePosixPath(entry.filename).relative_to(PACKAGE)
            if ".." in rel.parts or "\\" in str(rel) or ":" in str(rel):
                raise ValueError("Unexpected file path in Windows package")
            original = release.read(entry)
            if str(rel) == SERVER:
                if sha256(original).hexdigest() != EXPECTED:
                    raise ValueError("Unexpected server build")
                data = original
            else:
                folder = ROOT if str(rel) in NOTICES else ROOT / "windows"
                data = (folder / rel).read_bytes()
                if check and data != original:
                    raise ValueError(f"Different from the published ZIP: {rel}")
            content[str(rel)] = data
    required = NOTICES | {SERVER, "IchinoseLoki.vbs", "web/index.html", "Start-IchinoseLoki.bat"}
    if not required.issubset(content):
        raise ValueError("Missing a required Windows file")
    if check:
        print(f"Verified {len(content)} files in {BUNDLE.name}")
        return
    out = ROOT / "dist"
    out.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=out) as working:
        archive = Path(working) / "IchinoseLoki-local.zip"
        with ZipFile(archive, "w", ZIP_DEFLATED) as z:
            for name, data in content.items():
                z.writestr(f"{PACKAGE}/{name}", data)
        target = out / archive.name
        archive.replace(target)
        print(target)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--check", action="store_true", help="Compare the files against the released ZIP")
    assemble(cli.parse_args().check)
