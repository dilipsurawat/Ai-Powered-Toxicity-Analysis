import torch

def get_device() -> torch.device :
    """select the best available compute device."""

    if torch.cuda.is_available() :
        return torch.device('cuda')

    return torch.device("cpu")


def get_device_info() -> dict :
    """return basic hardware information."""
    device = get_device()
    return {
        'device': str(device),
        'cuda_availabe' : torch.cuda.is_available(),
        'cuda_device_count': torch.cuda.device_count(),
    }
