Web Author Toggle Tags Shortcut
===============================

Sample plugin that adds a keyboard shortcut for switching the tags display mode in Oxygen XML Web Author.

Pressing **Alt+Shift+T** (**Option+Shift+T** on macOS) in the editor toggles between:
 - **Full Tags with Attributes**
 - **No Tags**

If the current mode is anything other than *Full Tags with Attributes* (for example *Partial Tags*), the shortcut switches to *Full Tags with Attributes*.

The mode is changed through the same client option used by the **Tags** menu in the editor toolbar, so the menu stays in sync and the selected mode is remembered just as when it is chosen from the menu.

## Customization

The plugin consists of a single client-side JavaScript file, `web/plugin.js`. The following constants at the beginning of the file can be changed:

| Constant   | Default                       | Description |
|------------|-------------------------------|-------------|
| `SHORTCUT` | `M2 M3 T` (Alt+Shift+T)       | The keyboard shortcut. `M1` = Ctrl (Command on macOS), `M2` = Shift, `M3` = Alt (Option on macOS). |
| `ON_MODE`  | `full-tags-with-attributes`   | The tags mode activated by the shortcut. |
| `OFF_MODE` | `no-tags`                     | The tags mode set when the shortcut is pressed again. |

Possible tags modes: `no-tags`, `partial-tags`, `inline-tags`, `block-tags`, `full-tags`, `full-tags-with-attributes`.

**_NOTE:_** If the shortcut is already used by another action (for example, one contributed by a framework or by another plugin), the plugin does not override it. A warning is logged in the browser console instead. In this case, choose a different `SHORTCUT`.

**_NOTE:_** Avoid shortcuts reserved by the browser (for example, Ctrl+Shift+T, which reopens the last closed tab), since the browser handles them before Web Author does.
