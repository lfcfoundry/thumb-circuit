# Source of the game page

Edit the files here, then run `python3 build.py`. It writes `play/index.html`, the one file players load. Never edit that file by hand.

The files are joined in the order listed in `build.py`, with nothing added. They are pieces of one program, not separate modules: some files begin or end in the middle of a wrapper function, and a new file must be added to the list.

- `html/`: page markup around the script
- `style.css`: styles
- `js/`: the game code, numbered in load order
