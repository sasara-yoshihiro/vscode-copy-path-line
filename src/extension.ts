import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    const disposable = vscode.commands.registerCommand('extension.copyPathLine', function() {
        // Get the active text editor
        const editor = vscode.window.activeTextEditor;

        if (editor) {
            const document = editor.document;
            const selection = editor.selection;
            let filePath = document.uri.fsPath;

            // Normalize drive letter to uppercase on Windows
            if (process.platform === 'win32' && /^[a-z]:/.test(filePath)) {
                filePath = filePath.charAt(0).toUpperCase() + filePath.slice(1);
            }

            // Get line numbers (1-based)
            const startLine = selection.start.line + 1;
            const endLine = selection.end.line + 1;

            let textToCopy: string;
            
            if (selection.isEmpty || startLine === endLine) {
                // Single line or cursor only
                textToCopy = `${filePath}, ${startLine}`;
            } else {
                // Multiple lines selected
                textToCopy = `${filePath}, ${startLine}~${endLine}`;
            }

            vscode.env.clipboard.writeText(textToCopy);
        }
    });
    
    context.subscriptions.push(disposable);
}
