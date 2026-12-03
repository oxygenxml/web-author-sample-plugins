(function () {
  /**
   * Keyboard shortcut for the toggle action.
   * M1 = Ctrl (Cmd on macOS), M2 = Shift, M3 = Alt (Option on macOS).
   */
  var SHORTCUT = 'M2 M3 T';

  /** Tags mode used when "Full Tags with Attributes" is toggled off. */
  var OFF_MODE = 'no-tags';
  var ON_MODE = 'full-tags-with-attributes';

  var ACTION_ID = 'Custom/ToggleFullTagsWithAttributes';
  /** Client option documented in sync.api.Workspace.Options. */
  var TAGS_OPTION = 'sentinels.display.mode';

  /**
   * @return {string|null} The tags mode currently in effect: the user's choice, or else the
   * server default (Administration Page > Settings > Tags display mode).
   */
  function getCurrentTagsMode() {
    var mode = workspace.getOption(TAGS_OPTION);
    if (!mode) {
      try {
        mode = sync.options.ServerOptions.getServerOption('tags-mode');
      } catch (e) {
        mode = null;
      }
    }
    return mode;
  }

  /**
   * Toggles "Full Tags with Attributes" on/off.
   * @constructor
   */
  var ToggleFullTagsAction = function () {
    sync.actions.AbstractAction.call(this, SHORTCUT);
  };
  goog.inherits(ToggleFullTagsAction, sync.actions.AbstractAction);

  ToggleFullTagsAction.prototype.getDisplayName = function () {
    return 'Toggle Full Tags with Attributes';
  };

  ToggleFullTagsAction.prototype.actionPerformed = function (callback) {
    workspace.setOption(TAGS_OPTION, getCurrentTagsMode() === ON_MODE ? OFF_MODE : ON_MODE);
    callback && callback();
  };

  goog.events.listen(workspace, sync.api.Workspace.EventType.EDITOR_LOADED, function (e) {
    var actionsManager = e.editor.getActionsManager();
    var existing = actionsManager.getActionByShortcut(SHORTCUT);
    if (existing) {
      // Do not steal a shortcut that a framework or another plugin already uses.
      console.warn('[toggle-tags-shortcut] ' + SHORTCUT + ' is already used, the shortcut was not registered.');
      return;
    }
    actionsManager.registerAction(ACTION_ID, new ToggleFullTagsAction());
  });
})();
