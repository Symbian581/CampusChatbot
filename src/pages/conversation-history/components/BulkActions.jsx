import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActions = ({ 
  selectedCount, 
  onSelectAll, 
  onDeselectAll, 
  onBulkExport, 
  onBulkArchive, 
  onBulkDelete,
  totalCount,
  isMobile = false 
}) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);

  const handleConfirmAction = (action, actionFn) => {
    setConfirmAction({ action, actionFn });
    setShowConfirmDialog(true);
  };

  const executeAction = () => {
    if (confirmAction) {
      confirmAction?.actionFn();
      setShowConfirmDialog(false);
      setConfirmAction(null);
    }
  };

  const cancelAction = () => {
    setShowConfirmDialog(false);
    setConfirmAction(null);
  };

  if (selectedCount === 0) {
    return null;
  }

  if (isMobile) {
    return (
      <>
        <div className="fixed bottom-20 left-4 right-4 bg-card border border-border rounded-lg p-3 shadow-floating z-40">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">
              {selectedCount} selected
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={onDeselectAll}
              iconName="X"
              iconSize={14}
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onBulkExport}
              iconName="Download"
              iconSize={14}
              className="flex-1"
            >
              Export
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onBulkArchive}
              iconName="Archive"
              iconSize={14}
              className="flex-1"
            >
              Archive
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleConfirmAction('delete', onBulkDelete)}
              iconName="Trash2"
              iconSize={14}
              className="flex-1"
            >
              Delete
            </Button>
          </div>
        </div>

        {/* Confirmation Dialog */}
        {showConfirmDialog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-card border border-border rounded-lg p-6 max-w-sm w-full">
              <div className="flex items-center space-x-3 mb-4">
                <Icon name="AlertTriangle" size={20} className="text-warning" />
                <h3 className="text-lg font-semibold text-foreground">
                  Confirm Action
                </h3>
              </div>
              
              <p className="text-sm text-muted-foreground mb-6">
                Are you sure you want to {confirmAction?.action} {selectedCount} conversation{selectedCount > 1 ? 's' : ''}? 
                {confirmAction?.action === 'delete' && ' This action cannot be undone.'}
              </p>
              
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={cancelAction}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant={confirmAction?.action === 'delete' ? 'destructive' : 'default'}
                  size="sm"
                  onClick={executeAction}
                  className="flex-1"
                >
                  Confirm
                </Button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <div className="bg-card border border-border rounded-lg p-4 mb-6 shadow-conversation">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-foreground">
              {selectedCount} of {totalCount} conversations selected
            </span>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onSelectAll}
                iconName="CheckSquare"
                iconSize={14}
              >
                Select All
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onDeselectAll}
                iconName="Square"
                iconSize={14}
              >
                Deselect All
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onBulkExport}
              iconName="Download"
              iconSize={16}
            >
              Export Selected
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onBulkArchive}
              iconName="Archive"
              iconSize={16}
            >
              Archive Selected
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleConfirmAction('delete', onBulkDelete)}
              iconName="Trash2"
              iconSize={16}
            >
              Delete Selected
            </Button>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 max-w-md">
            <div className="flex items-center space-x-3 mb-4">
              <Icon name="AlertTriangle" size={24} className="text-warning" />
              <h3 className="text-lg font-semibold text-foreground">
                Confirm Bulk Action
              </h3>
            </div>
            
            <p className="text-sm text-muted-foreground mb-6">
              Are you sure you want to {confirmAction?.action} {selectedCount} conversation{selectedCount > 1 ? 's' : ''}? 
              {confirmAction?.action === 'delete' && ' This action cannot be undone.'}
            </p>
            
            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={cancelAction}
              >
                Cancel
              </Button>
              <Button
                variant={confirmAction?.action === 'delete' ? 'destructive' : 'default'}
                onClick={executeAction}
              >
                Confirm {confirmAction?.action}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BulkActions;